"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/data/site";
import { spring } from "@/lib/motion";
import { Button } from "./ui/Button";
import { Logo } from "./ui/LogoMark";
import { ProgressiveBlur } from "./ui/ProgressiveBlur";

const enter = { ...spring.slow, duration: 0.8, delay: 0.5 };

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Close on route change
  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: Escape closes, Tab is trapped inside the bar while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header>
      {/* Soft blur behind the floating bar */}
      <ProgressiveBlur to="top" className="fixed inset-x-0 top-0 z-[7] h-[84px] lg:h-[90px]" />

      {/* Desktop: pill on the left, CTA on the right */}
      <motion.div
        data-reveal
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter}
        className="fixed left-[30px] top-[30px] z-10 hidden font-display [font-variation-settings:normal] lg:block"
      >
        <nav aria-label="Main" className="flex items-center gap-6 rounded-full bg-paper p-[5px] pr-[26px] shadow-[0_0_0_1px_rgb(26_26_26/0.08)]">
          <Link href="/" aria-label={`${site.name} home`} className="block rounded-full">
            <Logo className="mx-2.5 h-[30px] w-auto" />
          </Link>
          <ul className="flex items-center">
            {site.nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex h-11 items-center px-4 text-small leading-[1.4] opacity-65 transition-opacity duration-200 hover:opacity-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </motion.div>
      <motion.div
        data-reveal
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter}
        className="fixed right-[30px] top-[30px] z-10 hidden rounded-full font-display shadow-[0_0_0_1px_rgb(26_26_26/0.08)] [font-variation-settings:normal] lg:block"
      >
        <Button href={site.cta.href} variant="light" size="sm">
          {site.cta.label}
        </Button>
      </motion.div>

      {/* Phone / tablet: full-width bar that expands into the menu */}
      <motion.div
        data-reveal
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter}
        className="fixed inset-x-5 top-5 z-10 font-display [font-variation-settings:normal] lg:hidden"
      >
        <div ref={panel} className="relative">
          <div className="flex items-center justify-between rounded-2xl bg-paper p-[5px] pr-4 shadow-[0_0_0_1px_rgb(26_26_26/0.08)]">
            <Link href="/" aria-label={`${site.name} home`} className="block rounded-full">
              <Logo className="mx-2.5 h-[30px] w-auto" />
            </Link>
            <button
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative -mr-2 flex size-11 items-center justify-center"
            >
              <span
                className={`absolute h-[5px] w-[30px] rounded-full bg-ink transition-transform duration-300 ease-out-soft ${open ? "rotate-45" : "-translate-y-[5px]"}`}
              />
              <span
                className={`absolute h-[5px] w-[30px] rounded-full bg-ink transition-transform duration-300 ease-out-soft ${open ? "-rotate-45" : "translate-y-[5px]"}`}
              />
            </button>
          </div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.nav
                id="mobile-menu"
                aria-label="Main"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={spring.ui}
                className="absolute inset-x-0 top-full mt-2 origin-top rounded-2xl bg-paper shadow-[0_20px_60px_rgb(26_26_26/0.15)]"
              >
                <ul className="flex flex-col p-5">
                  {site.nav.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...spring.ui, delay: 0.05 * i }}
                    >
                      <Link href={link.href} className="flex h-12 items-center text-h4 font-medium">
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                  <li className="pt-4">
                    <Button href={site.cta.href} size="sm">
                      {site.cta.label}
                    </Button>
                  </li>
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </header>
  );
}
