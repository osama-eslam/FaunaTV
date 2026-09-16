/**
 * A display title whose last word is set in moving champagne gold and the
 * rest in silk — the same treatment as the home hero, so every page headline
 * reads as part of one family.
 */
export default function LuxeTitle({ title }: { title: string }) {
  const cut = title.trimEnd().lastIndexOf(" ");
  if (cut < 0) return <span className="text-luxe">{title}</span>;
  return (
    <>
      <span className="text-silk">{title.slice(0, cut + 1)}</span>
      <span className="text-luxe">{title.slice(cut + 1)}</span>
    </>
  );
}
