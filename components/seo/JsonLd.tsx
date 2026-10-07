/**
 * Renders a JSON-LD structured-data block. Escapes `<` as `<` to prevent
 * markup injection even if data contains literal `</script>` strings from
 * user-entered content (e.g., legend titles). Per OWASP JSON-LD guidance,
 * this is the safe encoding even for JSON-in-HTML.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
