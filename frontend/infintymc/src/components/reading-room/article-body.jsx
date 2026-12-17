import { createElement } from "react";
import styles from "./article-body.module.css";
// Render the imported content as React elements, never as executable source HTML.
const allowedTags = new Set([
  "p",
  "br",
  "strong",
  "em",
  "ul",
  "ol",
  "li",
  "table",
  "thead",
  "tbody",
  "tr",
  "td",
  "th",
]);
function renderNodes(nodes, path = "body") {
  return nodes.map((node, index) => {
    if (typeof node === "string") return node;
    if (!allowedTags.has(node.tag)) return null;
    const key = `${path}-${index}`;
    if (node.tag === "br") return <br key={key} />;
    const children = renderNodes(node.children, key);
    if (node.tag === "table") {
      return (
        <div
          key={key}
          role="region"
          aria-label="Archived reference table"
          tabIndex={0}
          className={styles.tableScroll}
        >
          <table>{children}</table>
        </div>
      );
    }
    const spans =
      node.tag === "td" || node.tag === "th"
        ? {
            colSpan: node.attributes?.colSpan,
            rowSpan: node.attributes?.rowSpan,
          }
        : {};
    return createElement(node.tag, { key, ...spans }, children);
  });
}
export function ArticleBody({ body }) {
  return (
    <div className={styles.prose} data-reading-article>
      {renderNodes(body)}
    </div>
  );
}
