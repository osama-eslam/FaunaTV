import { getPosts, postPath, formatPostDate, type PostSummary } from "@/app/[lang]/blog/lib/blog";
import { safe } from "@/lib/data/safe";

/**
 * Legendary articles showcase: a moving horizontal marquee carrying a few
 * investigations from every category (2-3 here, 2-3 there), server-rendered
 * with real links/dates/excerpts. Pauses on hover/focus; respects
 * prefers-reduced-motion via globals.css.
 */
export default async function HomeArticles({ lang }: { lang: "ar" | "en" }) {
  const res = await safe("home articles", () => getPosts(lang, 1, 60));
  if (res.error) return null;

  // 2-3 per category, interleaved so categories alternate along the rail.
  const byCategory = new Map<string, PostSummary[]>();
  for (const p of res.data.posts) {
    const key = p.category?.slug ?? "articles";
    const list = byCategory.get(key) ?? [];
    if (list.length < 3) list.push(p);
    byCategory.set(key, list);
  }
  const groups = [...byCategory.values()];
  const posts: PostSummary[] = [];
  for (let round = 0; round < 3; round++)
    for (const g of groups) if (g[round]) posts.push(g[round]);
  if (!posts.length) return null;

  const t = lang === "en"
    ? { kicker: "The FaunaTV Journal", title: "Investigations from every corner of the wild", sub: "A few stories from each category, drifting by — hover to pause and read.", all: "All articles", min: "min read" }
    : { kicker: "مجلة فاونا تيفي", title: "تحقيقات من كل ركن في البرية", sub: "قصص مختارة من كل تصنيف تمر أمامك — وقّف عليها واقرأ.", all: "كل المقالات", min: "دقائق قراءة" };

  const card = (p: PostSummary, i: number) => (
    <a
      key={`${p.id}-${i}`}
      href={postPath(lang, p.content_kind, p.slug)}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="group relative w-[19rem] shrink-0 overflow-hidden rounded-[1.75rem] border border-edge bg-white/[0.03] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] transition duration-500 hover:-translate-y-2 hover:border-accent-gold/60 md:w-[22rem]"
    >
      {p.media?.public_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.media.public_url} alt={p.featured_image_alt ?? p.title} className="h-44 w-full object-cover opacity-85 transition duration-700 group-hover:scale-110 group-hover:opacity-100" loading="lazy" />
      )}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent-gold/70 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="p-6">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-black uppercase tracking-wider text-accent-gold">
          {p.category && <span>{lang === "en" ? p.category.name_en : p.category.name_ar}</span>}
          {p.published_at && <time dateTime={p.published_at} className="text-neutral-500">{formatPostDate(p.published_at, lang)}</time>}
        </p>
        <h3 className="mt-3 line-clamp-2 font-heading text-xl font-black leading-snug text-white transition group-hover:text-accent-gold">{p.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">{p.excerpt}</p>
        {p.reading_minutes ? <p className="mt-4 text-xs font-semibold text-neutral-500">{p.reading_minutes} {t.min}</p> : null}
      </div>
    </a>
  );

  return (
    <section className="relative w-full overflow-hidden py-16 md:py-24" aria-label={t.title}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-gold/50 to-transparent" />
      <header className="mx-auto mb-10 max-w-4xl px-6 text-center md:mb-14">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-accent-gold">{t.kicker}</p>
        <h2 className="mt-4 font-heading text-4xl font-black leading-tight text-white md:text-6xl">{t.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">{t.sub}</p>
      </header>

      <div className="articles-marquee relative" dir="ltr">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent md:w-32" />
        <div className="articles-marquee-track flex w-max gap-6 px-6">
          {[...posts, ...posts].map(card)}
        </div>
      </div>

      <div className="mt-12 text-center">
        <a href={lang === "en" ? "/en/blog" : "/blog"} className="inline-block rounded-full border border-accent-gold/50 bg-accent-gold/10 px-8 py-3 text-sm font-black text-accent-gold transition hover:bg-accent-gold hover:text-black">{t.all} ←</a>
      </div>
    </section>
  );
}
