import Image from "next/image";
import Link from "next/link";
import { ArrowUpIcon } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/data/site";
import { Button } from "./ui/Button";
import { Logo, Wordmark } from "./ui/LogoMark";
import { SocialIcon } from "./ui/SocialIcon";

/**
 * The footer is fixed behind the page (z-1). A transparent spacer after
 * <main> lets the content scroll away and reveal it.
 */
export function Footer() {
  const f = site.footer;
  return (
    <>
      <div aria-hidden className="pointer-events-none relative z-0 h-svh lg:h-[calc(100svh-126px)]" />
      <footer className="fixed inset-0 z-[1] flex h-svh flex-col justify-end overflow-hidden bg-ink font-display [font-variation-settings:normal] px-gutter pb-10 pt-[130px] text-paper lg:pt-[170px]">
        {/* Background art, faded out towards the bottom */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[127%]"
          style={{ maskImage: "linear-gradient(0deg, transparent 8.6%, #000 29.4%)" }}
        >
          <Image
            src={f.background.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-top"
          />
          {/* Scrim so the links stay readable over the render */}
          <div className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/65 to-ink/55" />
        </div>

        <div className="relative z-[2] flex flex-col gap-10 pb-[150px] md:pb-[200px] lg:flex-row lg:gap-0 lg:pb-[250px]">
          <div className="flex flex-col gap-[30px] lg:w-1/2 lg:pr-[70px]">
            <div className="flex flex-col gap-[15px]">
              <Link href="/" aria-label={`${site.name} home`} className="flex w-fit pb-2">
                <Logo className="h-[52px] w-auto" />
              </Link>
              <div className="flex flex-col gap-5">
                <p className="max-w-[400px] font-sans text-body-sm font-light">{f.blurb}</p>
                <form
                  action="#"
                  className="flex h-[54px] w-full max-w-[400px] items-center gap-2 rounded-[17px] bg-paper/20 p-1.5"
                >
                  <label className="min-w-0 flex-1">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder={f.emailPlaceholder}
                      className="h-[42px] w-full rounded-sm bg-transparent px-3 text-small text-paper placeholder:text-paper/50 focus-visible:outline-offset-0"
                    />
                  </label>
                  <Button type="submit" variant="light" size="sm">
                    {f.subscribe}
                  </Button>
                </form>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              <p className="text-small font-medium">{f.followLabel}</p>
              <div className="flex max-w-[400px] items-center justify-between gap-4">
                <ul className="flex gap-2.5">
                  {f.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="relative flex size-[34px] items-center justify-center rounded-xs bg-paper/10 transition-colors duration-200 before:absolute before:-inset-[5px] hover:bg-paper/25"
                      >
                        <SocialIcon name={s.icon} />
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="#content" className="group flex h-[34px] items-center gap-2 text-small font-medium">
                  Back to top
                  <ArrowUpIcon aria-hidden size={16} className="transition-transform duration-300 ease-out-soft group-hover:-translate-y-1" />
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-y-8 md:grid-cols-3 lg:flex lg:w-1/2 lg:pr-20">
            {f.columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-5 pl-[17px] lg:w-[200px]">
                <p className="text-body font-medium tracking-normal">{col.title}</p>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Giant wordmark along the bottom edge */}
        <Wordmark className="pointer-events-none absolute inset-x-(--gutter) bottom-5 z-[2] h-auto w-[calc(100%-2*var(--gutter))] text-paper lg:bottom-8" />
      </footer>
    </>
  );
}

function FooterLink({ label, href, external }: { label: string; href: string; external?: boolean }) {
  const className =
    "group relative flex h-[33px] w-fit items-center text-small font-light transition-opacity duration-200 hover:opacity-70";
  const tick = (
    <span
      aria-hidden
      className="absolute -left-[35px] top-1/2 h-px w-[15px] origin-left scale-x-0 bg-paper/50 transition-transform duration-300 ease-out-soft group-hover:scale-x-100"
    />
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {tick}
      {label}
    </a>
  ) : (
    <Link href={href} className={className}>
      {tick}
      {label}
    </Link>
  );
}
