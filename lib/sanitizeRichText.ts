const ALLOWED_TAGS = new Set(["p", "br", "strong", "b", "em", "i", "u", "s", "strike", "del", "hr", "ul", "ol", "li", "a", "h2", "h3", "blockquote"]);

export function sanitizeRichText(value: string): string {
  return value
    .replace(/<\s*(script|style|iframe|object|svg)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<!--([\s\S]*?)-->/g, "")
    .replace(/<\/?([a-z0-9-]+)([^>]*)>/gi, (tag, rawName: string, rawAttributes: string) => {
      const name = rawName.toLowerCase();
      if (!ALLOWED_TAGS.has(name)) return "";
      if (tag.startsWith("</")) return `</${name}>`;
      if (name === "br" || name === "hr") return `<${name}>`;
      if (name !== "a") return `<${name}>`;
      const href = rawAttributes.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2] ?? "";
      const safeHref = /^(https?:\/\/|mailto:)/i.test(href) ? href.replace(/["<>]/g, "") : "";
      return safeHref ? `<a href="${safeHref}" rel="noopener noreferrer">` : "<a>";
    });
}
