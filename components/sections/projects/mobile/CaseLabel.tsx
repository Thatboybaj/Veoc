import { Reveal } from "../../../ui/Reveal";

/** Numbered mono eyebrow: “/ 03 / Screens / Onboarding”. */
export function CaseLabel({ index, children }: { index: number; children: string }) {
  return (
    <Reveal>
      <p className="font-mono text-label font-light uppercase opacity-60">
        {`/ ${String(index).padStart(2, "0")} / ${children}`}
      </p>
    </Reveal>
  );
}
