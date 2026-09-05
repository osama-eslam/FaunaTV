import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createSupabaseReadOnlyServerClient } from "@/lib/supabase/server";
import { isPrimarySuperAdmin } from "@/lib/superAdmin/allowlist";

export const runtime = "nodejs";

const BLOG_BUCKET = "blog-media";
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/avif"];
const MAX_BYTES = 5 * 1024 * 1024;

function blogClient() {
  const url = process.env.BLOG_SUPABASE_URL;
  const key = process.env.BLOG_SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Missing BLOG_SUPABASE env vars");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function verifyOwner() {
  const supabase = await createSupabaseReadOnlyServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "يجب تسجيل الدخول." };
  if (!isPrimarySuperAdmin(user.email))
    return { ok: false as const, error: "غير مصرَّح لك." };
  return { ok: true as const };
}

export async function POST(request: Request) {
  const auth = await verifyOwner();
  if (!auth.ok)
    return NextResponse.json({ error: auth.error }, { status: 403 });

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const articleId = formData.get("articleId") as string | null;

  if (!file || !articleId)
    return NextResponse.json(
      { error: "الملف ومعرّف المقال مطلوبان." },
      { status: 400 }
    );

  if (!ALLOWED_TYPES.includes(file.type))
    return NextResponse.json({ error: "نوع الملف غير مدعوم." }, { status: 400 });
  if (file.size > MAX_BYTES)
    return NextResponse.json({ error: "حجم الملف يتجاوز 5MB." }, { status: 400 });

  const blog = blogClient();
  const ext = file.name.includes(".")
    ? file.name.slice(file.name.lastIndexOf(".") + 1).toLowerCase()
    : "png";
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadErr } = await blog.storage
    .from(BLOG_BUCKET)
    .upload(path, buffer, { contentType: file.type, upsert: false });
  if (uploadErr)
    return NextResponse.json({ error: uploadErr.message }, { status: 500 });

  const { data: urlData } = blog.storage.from(BLOG_BUCKET).getPublicUrl(path);

  const { data: mediaRow, error: mediaErr } = await blog
    .from("blog_media")
    .insert({
      storage_path: path,
      public_url: urlData.publicUrl,
      mime_type: file.type,
      bytes: file.size,
      source_name: "admin_upload",
    })
    .select("id")
    .single();
  if (mediaErr) {
    await blog.storage.from(BLOG_BUCKET).remove([path]);
    return NextResponse.json({ error: mediaErr.message }, { status: 500 });
  }

  const { error: linkErr } = await blog
    .from("blog_articles")
    .update({ featured_image_id: mediaRow.id })
    .eq("id", articleId);
  if (linkErr) {
    await blog.storage.from(BLOG_BUCKET).remove([path]);
    await blog.from("blog_media").delete().eq("id", mediaRow.id);
    return NextResponse.json({ error: linkErr.message }, { status: 500 });
  }

  const { data: article } = await blog
    .from("blog_articles")
    .select("translation_group_id")
    .eq("id", articleId)
    .single();

  if (article?.translation_group_id) {
    await blog
      .from("blog_articles")
      .update({ featured_image_id: mediaRow.id })
      .eq("translation_group_id", article.translation_group_id)
      .neq("id", articleId);
  }

  return NextResponse.json({
    mediaId: mediaRow.id,
    publicUrl: urlData.publicUrl,
  });
}

export async function PUT(request: Request) {
  const auth = await verifyOwner();
  if (!auth.ok)
    return NextResponse.json({ error: auth.error }, { status: 403 });

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const articleId = formData.get("articleId") as string | null;

  if (!file || !articleId)
    return NextResponse.json(
      { error: "الملف ومعرّف المقال مطلوبان." },
      { status: 400 }
    );

  if (!ALLOWED_TYPES.includes(file.type))
    return NextResponse.json({ error: "نوع الملف غير مدعوم." }, { status: 400 });
  if (file.size > MAX_BYTES)
    return NextResponse.json({ error: "حجم الملف يتجاوز 5MB." }, { status: 400 });

  const blog = blogClient();

  const { data: article } = await blog
    .from("blog_articles")
    .select("featured_image_id, translation_group_id")
    .eq("id", articleId)
    .single();

  const oldMediaId = article?.featured_image_id as string | null;

  const ext = file.name.includes(".")
    ? file.name.slice(file.name.lastIndexOf(".") + 1).toLowerCase()
    : "png";
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadErr } = await blog.storage
    .from(BLOG_BUCKET)
    .upload(path, buffer, { contentType: file.type, upsert: false });
  if (uploadErr)
    return NextResponse.json({ error: uploadErr.message }, { status: 500 });

  const { data: urlData } = blog.storage.from(BLOG_BUCKET).getPublicUrl(path);

  const { data: mediaRow, error: mediaErr } = await blog
    .from("blog_media")
    .insert({
      storage_path: path,
      public_url: urlData.publicUrl,
      mime_type: file.type,
      bytes: file.size,
      source_name: "admin_upload",
    })
    .select("id")
    .single();
  if (mediaErr) {
    await blog.storage.from(BLOG_BUCKET).remove([path]);
    return NextResponse.json({ error: mediaErr.message }, { status: 500 });
  }

  if (article?.translation_group_id) {
    await blog
      .from("blog_articles")
      .update({ featured_image_id: mediaRow.id })
      .eq("translation_group_id", article.translation_group_id);
  } else {
    await blog
      .from("blog_articles")
      .update({ featured_image_id: mediaRow.id })
      .eq("id", articleId);
  }

  if (oldMediaId) {
    const { data: oldMedia } = await blog
      .from("blog_media")
      .select("storage_path")
      .eq("id", oldMediaId)
      .single();
    if (oldMedia?.storage_path) {
      await blog.storage.from(BLOG_BUCKET).remove([oldMedia.storage_path]);
    }
    await blog.from("blog_media").delete().eq("id", oldMediaId);
  }

  return NextResponse.json({
    mediaId: mediaRow.id,
    publicUrl: urlData.publicUrl,
  });
}

export async function DELETE(request: Request) {
  const auth = await verifyOwner();
  if (!auth.ok)
    return NextResponse.json({ error: auth.error }, { status: 403 });

  let body: { articleId?: string };
  try {
    body = (await request.json()) as { articleId?: string };
  } catch {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 });
  }
  if (!body.articleId)
    return NextResponse.json({ error: "معرّف المقال مطلوب." }, { status: 400 });

  const blog = blogClient();

  const { data: article } = await blog
    .from("blog_articles")
    .select("featured_image_id, translation_group_id")
    .eq("id", body.articleId)
    .single();

  const mediaId = article?.featured_image_id as string | null;
  if (!mediaId)
    return NextResponse.json({ error: "لا توجد صورة مميزة لهذا المقال." }, { status: 404 });

  if (article?.translation_group_id) {
    await blog
      .from("blog_articles")
      .update({ featured_image_id: null })
      .eq("translation_group_id", article.translation_group_id);
  } else {
    await blog
      .from("blog_articles")
      .update({ featured_image_id: null })
      .eq("id", body.articleId);
  }

  const { data: media } = await blog
    .from("blog_media")
    .select("storage_path")
    .eq("id", mediaId)
    .single();
  if (media?.storage_path) {
    await blog.storage.from(BLOG_BUCKET).remove([media.storage_path]);
  }
  await blog.from("blog_media").delete().eq("id", mediaId);

  return NextResponse.json({ ok: true });
}
