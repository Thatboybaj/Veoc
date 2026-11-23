import { SplitWords } from "../../ui/SplitWords";

/** Label plus animated h2, shared by the Services sections. */
export function ServicesHeading({ label, title, tone = "light" }: { label: string; title: string; tone?: "light" | "dark" }) {
  return (
    <div className="flex flex-col gap-4">
      <p className={`case-label ${tone === "dark" ? "text-paper/70" : "text-ink/65"}`}>{label}</p>
      <h2 className="max-w-[820px] text-h2 font-normal">
        <SplitWords text={title} />
      </h2>
    </div>
  );
}
