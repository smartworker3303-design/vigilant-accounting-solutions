import React from "react";

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-bold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, rawUrl] = linkMatch;
      const isSafeUrl =
        rawUrl.startsWith("https://") ||
        rawUrl.startsWith("http://") ||
        rawUrl.startsWith("/");
      if (isSafeUrl) {
        return (
          <a
            key={index}
            href={rawUrl}
            target={rawUrl.startsWith("/") ? undefined : "_blank"}
            rel={rawUrl.startsWith("/") ? undefined : "noopener noreferrer"}
            className="text-accent font-semibold underline hover:text-accent-hover"
          >
            {label}
          </a>
        );
      }
      return <span key={index}>{label}</span>;
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function SafeMarkdownBody({ content }: { content: string }) {
  if (!content.trim()) {
    return (
      <p className="text-gray-400 italic">
        Start writing your article content to see the live formatted preview here.
      </p>
    );
  }

  const lines = content.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul
        key={`list-${keyPrefix}`}
        className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed text-base md:text-lg"
      >
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(index);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2).trim());
      return;
    }

    flushList(index);

    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${index}`}
          className="text-xl md:text-2xl font-extrabold text-primary pt-3"
        >
          {renderInlineFormatting(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${index}`}
          className="text-2xl md:text-3xl font-black text-primary pt-4 border-b border-gray-100 pb-2"
        >
          {renderInlineFormatting(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`quote-${index}`}
          className="border-l-4 border-accent bg-orange-50/60 px-5 py-4 rounded-r-xl italic text-gray-700 font-medium"
        >
          {renderInlineFormatting(line.slice(2))}
        </blockquote>
      );
    } else {
      elements.push(
        <p
          key={`p-${index}`}
          className="text-gray-700 leading-relaxed text-base md:text-lg"
        >
          {renderInlineFormatting(line)}
        </p>
      );
    }
  });

  flushList(lines.length);

  return <div className="space-y-4">{elements}</div>;
}
