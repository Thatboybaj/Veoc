import Image from "next/image";
import type { ProductCase } from "@/data/projects";
import { DesktopFrame } from "../../../ui/DesktopFrame";
import { PhoneFrame } from "../../../ui/PhoneFrame";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "../mobile/CaseLabel";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

const INK = "#1a1a1a";
const PAPER = "#ffffff";

const luminance = (hex: string) => {
  const raw = hex.replace("#", "");
  const full = raw.length === 3 ? [...raw].map((c) => c + c).join("") : raw.slice(0, 6);
  const n = parseInt(full, 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** Whichever of ink or paper reads better on this swatch. */
const textOn = (hex: string) => {
  const bg = luminance(hex);
  return contrast(bg, luminance(PAPER)) >= contrast(bg, luminance(INK)) ? PAPER : INK;
};

/** Empty, loading and error screens as a labelled grid. */
export function ProductStates({ data, index }: { data: ProductCase["states"]; index: number }) {
  if (data.items.length === 0) return null;
  return (
    <section className="flex flex-col gap-10 px-gutter py-[80px] lg:py-[120px]">
      <CaseLabel index={index}>{data.label}</CaseLabel>
      <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <h2 className="max-w-[640px] text-h2 font-medium">{noOrphan(data.title)}</h2>
        <p className="max-w-[36em] self-end text-body font-light text-ink/75">{data.body}</p>
      </Reveal>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {data.items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={(i % 3) * 0.08} className="flex flex-col gap-3">
            <DesktopFrame src={item.image.src} alt={item.image.alt} sizes="(min-width: 1200px) 31vw, (min-width: 810px) 46vw, 94vw" />
            <h3 className="text-h4 font-medium">{item.name}</h3>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** Color tokens and type, on the client's tint. */
export function ProductSystem({ data, index }: { data: ProductCase["system"]; index: number }) {
  if (data.colors.length === 0 && !data.typeFamily) return null;
  return (
    <section className="flex flex-col gap-8 px-gutter pb-[100px] lg:pb-[150px]">
      <CaseLabel index={index}>{data.label}</CaseLabel>
      <Reveal>
        <h2 className="max-w-[760px] text-h2 font-medium">{noOrphan(data.title)}</h2>
      </Reveal>
      <div className="grid gap-2.5 lg:grid-cols-2">
        {data.typeFamily && (
          <Reveal className="flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-(--case-tint) p-6 lg:p-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-h3 font-medium">{noOrphan(data.typeFamily)}</h3>
              <p className="max-w-[34em] text-small text-ink/80">{data.typeNote}</p>
            </div>
            {data.specimen && (
              <Image
                src={data.specimen.src}
                alt={data.specimen.alt}
                width={1696}
                height={564}
                sizes="(min-width: 1200px) 45vw, 100vw"
                quality={SHOT_QUALITY}
                className="h-auto w-full rounded-lg"
              />
            )}
          </Reveal>
        )}
        {data.colors.length > 0 && (
          <Reveal delay={0.1}>
            <ul className="grid h-full grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
              {data.colors.map((c) => (
                <li
                  key={c.hex}
                  className="flex min-h-[132px] min-w-0 flex-col justify-between gap-4 rounded-2xl p-5 shadow-[inset_0_0_0_1px_rgb(26_26_26/0.08)]"
                  style={{ backgroundColor: c.hex, color: textOn(c.hex) }}
                >
                  <span className="text-body-sm font-medium">{c.name}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="tabular font-mono text-label">{c.hex}</span>
                    <span className="text-caption">{c.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Desktop and phone versions of the same screen, the phone overlapping the window's corner. */
export function ProductResponsive({ data, index }: { data: ProductCase["responsive"]; index: number }) {
  if (data.pairs.length === 0) return null;
  return (
    <section className="mx-(--frame) flex flex-col gap-10 rounded-2xl bg-(--case-deep) px-[calc(var(--gutter)-var(--frame))] py-[64px] text-paper lg:py-[100px]">
      <CaseLabel index={index}>{data.label}</CaseLabel>
      <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <h2 className="max-w-[640px] text-h2 font-medium">{noOrphan(data.title)}</h2>
        <p className="max-w-[36em] self-end text-body font-light text-paper/85">{data.body}</p>
      </Reveal>
      <ul className="flex flex-col gap-12 lg:gap-20">
        {data.pairs.map((pair, i) => (
          <Reveal as="li" key={pair.desktop.src} className={`relative pb-10 md:pb-14 ${i % 2 ? "pl-[14%]" : "pr-[14%]"}`}>
            <DesktopFrame src={pair.desktop.src} alt={pair.desktop.alt} sizes="(min-width: 1200px) 80vw, 82vw" />
            <PhoneFrame
              src={pair.mobile.src}
              alt={pair.mobile.alt}
              sizes="(min-width: 1200px) 240px, 26vw"
              className={`absolute bottom-0 w-[26%] max-w-[240px] ${i % 2 ? "left-0" : "right-0"}`}
            />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
