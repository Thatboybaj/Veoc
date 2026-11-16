import Link from "next/link";
import { PixelIcon } from "./PixelIcon";

type Variant = "primary" | "secondary" | "light";
type Size = "lg" | "sm";

const shell: Record<Variant, string> = {
  primary: "bg-ink text-paper",
  secondary: "bg-ink-raised text-paper",
  light: "bg-paper text-ink",
};
const chip: Record<Variant, string> = {
  primary: "bg-paper text-ink",
  secondary: "bg-ink text-paper",
  light: "bg-ink text-paper",
};
// Nested radii stay concentric: inner = outer − 3px padding (16→14 ≈, 12→10 ≈).
const sizes: Record<Size, { shell: string; chip: string; label: string }> = {
  lg: {
    shell: "h-[65px] gap-4 rounded-xl p-[3px] pr-6",
    chip: "h-[59px] w-[65px] rounded-lg",
    label: "px-2.5 text-[1rem] leading-6",
  },
  sm: {
    shell: "h-[44px] gap-1.5 rounded-md p-[3px] pr-2.5",
    chip: "h-[38px] w-10 rounded-sm",
    label: "px-2 text-small leading-[1.4]",
  },
};

type ButtonProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & (
  | { href: string; type?: never; disabled?: never }
  | { href?: undefined; type?: "button" | "submit"; disabled?: boolean }
);

export function Button({ children, variant = "primary", size = "lg", className = "", ...rest }: ButtonProps) {
  const s = sizes[size];
  const classes = `group/btn inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-[transform,filter] duration-200 ease-out-soft hover:brightness-[1.15] active:scale-[0.97] ${shell[variant]} ${s.shell} ${className}`;
  const inner = (
    <>
      <span
        className={`flex shrink-0 items-center justify-center transition-transform duration-300 ease-out-soft group-hover/btn:scale-[0.94] ${chip[variant]} ${s.chip}`}
      >
        <PixelIcon compact={size === "sm"} />
      </span>
      <span className={s.label}>{children}</span>
    </>
  );

  if (rest.href !== undefined) {
    const external = /^https?:/.test(rest.href);
    return external ? (
      <a href={rest.href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    ) : (
      <Link href={rest.href} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={rest.type ?? "button"} disabled={rest.disabled} className={classes}>
      {inner}
    </button>
  );
}
