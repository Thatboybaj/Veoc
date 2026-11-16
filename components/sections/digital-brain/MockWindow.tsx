import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";

/**
 * Frosted "app window" used by the two use-case illustrations: title bar with
 * three dots and a search glyph, plus a second sheet peeking out underneath.
 * A container (`@container`) so its contents adapt to its own width.
 */
export function MockWindow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="img" aria-label={label} className="@container relative h-[260px] w-full max-w-[470px] text-paper select-none">
      <div
        aria-hidden
        className="absolute inset-x-5 -bottom-5 h-[31px] rounded-2xl bg-paper/25 backdrop-blur-[10px] [mask-image:linear-gradient(transparent_28%,#000)]"
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-paper/10 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.3)] backdrop-blur-[10px]">
        <div className="flex h-10 shrink-0 items-center justify-between bg-paper/20 pr-4 pl-[15px] shadow-[inset_0_-1px_0_rgb(255_255_255/0.3)]">
          <span className="flex gap-[5px]">
            <i className="size-2 rounded-full bg-paper" />
            <i className="size-2 rounded-full bg-paper" />
            <i className="size-2 rounded-full bg-paper" />
          </span>
          <MagnifyingGlassIcon size={18} />
        </div>
        {children}
      </div>
    </div>
  );
}
