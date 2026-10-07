/**
 * Renders a JSON-LD structured-data block. Escapes `<` as `<` to prevent
 * markup injection even if data contains literal `</script>` strings from
 * user-entered content (e.g., legend titles). Per OWASP JSON-LD guidance,
 * this is the safe encoding even for JSON-in-HTML.
 *
 * Every non-ASCII character is escaped as `\uXXXX` as well. The block is over
 * the size at which React's RSC payload carries a string as a length-prefixed
 * text row, and that length is counted in UTF-8 bytes. Google's AdSense
 * renderer (the one behind the dashboard preview) alters non-ASCII text in the
 * page before the payload is parsed, so the byte count no longer matched, the
 * parser misread the rows that followed, and the whole page fell into the
 * error boundary ("t.reason.enqueueModel is not a function"). Pure-ASCII
 * content has no byte/character gap to drift on. The escapes are standard
 * JSON, so the parsed structured data is identical.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/[\u007f-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
