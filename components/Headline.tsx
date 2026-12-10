import type { Headline as HeadlineContent } from "@/content/site";

/** Renders a headline with its one key phrase in Royal Blue italic (Pale Blue on dark). */
export function Headline({
  value,
  as: Tag = "h1",
  tone = "light",
  className = "",
}: {
  value: HeadlineContent;
  as?: "h1" | "h2" | "h3";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Tag className={className}>
      {value.text}
      {value.em && (
        <>
          {" "}
          <em className={`italic ${tone === "dark" ? "text-pale" : "text-royal"}`}>{value.em}</em>
        </>
      )}
    </Tag>
  );
}
