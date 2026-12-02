import { useMemo } from "react";
import DOMPurify from "dompurify";

const config = {
  ALLOWED_TAGS: [
    "p",
    "br",
    "strong",
    "em",
    "u",
    "s",
    "blockquote",
    "pre",
    "code",
    "h2",
    "h3",
    "h4",
    "ul",
    "ol",
    "li",
    "a",
    "img",
    "hr",
  ],
  ALLOWED_ATTR: ["href", "title", "src", "alt", "width", "height"],
};

DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName === "A" && node.hasAttribute("href")) {
    node.setAttribute("target", "_blank");
    node.setAttribute("rel", "noopener noreferrer");
  }
});

function SafeHtml({ html, className }) {
  const clean = useMemo(() => DOMPurify.sanitize(html ?? "", config), [html]);

  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: clean }} />
  );
}

export default SafeHtml;
