import type { Root } from "mdast";

/**
 * Pandoc-style heading anchors: `## Some heading {#some-slug}`.
 *
 * The content engine writes anchors into the Markdown so that headings have
 * stable ids an in-page table of contents (or an external link) can target.
 * Plain Markdown has no such syntax, so without this the marker renders as
 * literal text at the end of the heading AND no element carries the id —
 * both halves of the bug come from the same missing step.
 *
 * Deliberately inline rather than a dependency. The packaged alternatives
 * (rehype-slug and friends) do something different: they *invent* ids by
 * slugifying heading text, which would silently disagree with the ids the
 * author already chose — and would mangle them outright for Arabic headings.
 *
 * Only top-level headings are walked because that is where mdast puts them; a
 * heading nested in a blockquote or list item is not a link target.
 *
 * Shared by every route that renders blog_articles Markdown — the original
 * /blog/[slug] page, and /events/[slug] and /legends/[slug], which read the
 * same table under a different content_kind.
 */
const HEADING_ID = /\s*\{#([^}\s]+)\}\s*$/;

export function remarkHeadingId() {
  return (tree: Root) => {
    for (const node of tree.children) {
      if (node.type !== "heading") continue;

      // The marker is the last thing in the heading and survives inline
      // parsing as plain text, so the last child is the only one to check.
      const last = node.children.at(-1);
      if (!last || last.type !== "text") continue;

      const match = HEADING_ID.exec(last.value);
      if (!match) continue;

      last.value = last.value.slice(0, match.index).trimEnd();
      node.data = {
        ...node.data,
        // `hProperties` is how an mdast node asks the hast conversion for a
        // real attribute on the rendered <h2>; setting `id` on the mdast node
        // itself would go nowhere.
        hProperties: { ...(node.data?.hProperties ?? {}), id: match[1] },
      };
    }
  };
}
