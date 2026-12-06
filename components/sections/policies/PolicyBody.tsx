import type { Policy, PolicyBlock, Rich } from "@/data/policies";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

/** Reading measure: ~70 characters of 16px body copy. */
const measure = "max-w-[70ch]";

function RichText({ content }: { content: Rich }) {
  if (typeof content === "string") return content;
  return content.map((part, i) => {
    if (typeof part === "string") return part;
    if (part.href)
      return (
        <a
          key={i}
          href={part.href}
          className="relative underline underline-offset-4 transition-opacity duration-200 before:absolute before:-inset-y-3 before:inset-x-0 hover:opacity-70 active:opacity-50"
        >
          {part.text}
        </a>
      );
    return part.strong ? (
      <strong key={i} className="font-normal">
        {part.text}
      </strong>
    ) : (
      part.text
    );
  });
}

/** Space above a block depends on what precedes it (a list hugs its lead-in paragraph). */
function gapAbove(block: PolicyBlock, prev?: PolicyBlock) {
  if (!prev) return "";
  if (block.type === "heading") return "mt-10";
  if (block.type === "list" && prev.type === "paragraph") return "";
  return "mt-5";
}

// The page h1 is the policy title, so clauses start at h2 to keep the outline in order.
const headings = {
  section: { Tag: "h2", className: "text-[1.625rem] leading-[1.4] tracking-[-0.01em] font-medium lg:text-h3" },
  sub: { Tag: "h3", className: "text-h4 font-medium" },
  display: { Tag: "h2", className: "text-[1.625rem] leading-[1.15] font-medium md:text-h2" },
} as const;

export function PolicyBody({ policy }: { policy: Policy }) {
  return (
    <section className="rounded-b-2xl bg-ink p-(--frame)">
      <Reveal onLoad delay={0.2} className="rounded-4xl bg-ink-soft px-5 pt-10 pb-[50px] lg:px-10 lg:pt-[50px] lg:pb-[180px]">
        <article className="max-w-[1000px] text-body font-light text-paper/90">
          {policy.blocks.map((block, i) => {
            const gap = gapAbove(block, policy.blocks[i - 1]);
            if (block.type === "heading") {
              const { Tag, className } = headings[block.level];
              return (
                <Tag key={i} className={`${className} ${gap}`}>
                  {noOrphan(block.text)}
                </Tag>
              );
            }
            if (block.type === "list") {
              const List = block.ordered ? "ol" : "ul";
              return (
                <List key={i} className={`${measure} ${gap} pl-[19px] ${block.ordered ? "list-decimal" : "list-disc"}`}>
                  {block.items.map((item, j) => (
                    <li key={j}>
                      <RichText content={item} />
                    </li>
                  ))}
                </List>
              );
            }
            return (
              <p key={i} className={`${measure} ${gap}`}>
                <RichText content={block.content} />
              </p>
            );
          })}
        </article>
      </Reveal>
    </section>
  );
}
