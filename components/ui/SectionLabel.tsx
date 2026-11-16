import { LogoMark } from "./LogoMark";

type SectionLabelProps = {
  children: string;
  /** Which side the logo mark sits on */
  mark?: "start" | "end";
  /** `dark` = used on an ink background */
  tone?: "light" | "dark";
  className?: string;
};

/** Mono eyebrow: logo mark — hairline — LABEL. */
export function SectionLabel({ children, mark = "start", tone = "light", className = "" }: SectionLabelProps) {
  const rule = tone === "dark" ? "bg-paper/10" : "bg-ink/20";
  return (
    <div
      className={`flex w-full items-center gap-5 ${mark === "end" ? "flex-row-reverse" : ""} ${className}`}
    >
      <LogoMark className="h-5 w-auto shrink-0" />
      <span className={`h-px flex-1 ${rule}`} />
      <p className="font-mono text-label font-light uppercase">{children}</p>
    </div>
  );
}
