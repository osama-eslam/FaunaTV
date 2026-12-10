/**
 * Editorial statement for the homepage: what FaunaTV is, how it is made, and
 * where its strongest reading lives — in plain server-rendered text, not only
 * cinematic cards. Rendered inside Home on the happy path and by the route
 * itself when the feed is unavailable, so the homepage never serves a
 * reviewer an empty shell.
 */
export default function EditorialIntro({ lang }: { lang: "ar" | "en" }) {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-6 pb-4 pt-10 text-center md:px-10">
  <h2 className="font-heading text-2xl font-black text-white md:text-3xl">
    {lang === "en"
      ? "Documented wildlife stories, researched and sourced"
      : "قصص برية موثّقة، بالبحث والمصدر"}
  </h2>
  <p className="mx-auto mt-4 max-w-3xl text-sm leading-[1.95] text-neutral-400 md:text-base">
    {lang === "en"
      ? "FaunaTV is a bilingual wildlife archive edited in Alexandria, Egypt. We document famous individual animals by name, date and source, build species files from published measurements, and write long-form investigations whose sources are listed at the end of every article. Start with our articles and investigations, browse the animal encyclopedia, or compare species head to head on documented numbers — everything is free to read, in Arabic and English."
      : "فاونا تيفي أرشيف بري ثنائي اللغة يُحرَّر في الإسكندرية، مصر. نوثّق أشهر الحيوانات بالاسم والتاريخ والمصدر، ونبني ملفات الأنواع من قياسات منشورة، ونكتب تحقيقات مطوّلة مصادرها مذكورة في نهاية كل مقال. ابدأ من المقالات والتحقيقات، أو تصفّح موسوعة الحيوانات، أو قارن بين الأنواع وجهًا لوجه بأرقام موثّقة — كل شيء مجاني، بالعربية والإنجليزية."}
  </p>
  <nav className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold">
    {[
      { href: "/blog", ar: "المقالات والتحقيقات", en: "Articles & investigations" },
      { href: "/animals", ar: "موسوعة الحيوانات", en: "Animal encyclopedia" },
      { href: "/compare", ar: "مقارنات موثّقة", en: "Documented comparisons" },
      { href: "/about", ar: "من نحن وكيف نحرّر", en: "About & how we edit" },
    ].map((item) => (
      <a
        key={item.href}
        href={`${lang === "en" ? "/en" : ""}${item.href}`}
        className="rounded-full border border-edge bg-white/[0.03] px-4 py-2 text-neutral-300 transition-colors hover:border-accent-gold/40 hover:text-accent-gold"
      >
        {lang === "en" ? item.en : item.ar}
      </a>
    ))}
  </nav>
</section>
  );
}
