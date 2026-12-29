"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ThemeControl } from "@/components/ui/ThemeControl";
import { mainNav, site } from "@/config/site";
import { useHideOnScroll } from "@/hooks/useHideOnScroll";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";
import { contactLinks } from "@/lib/contact";
import { Logo } from "./Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const scrolled = useScrolled(16);
  const hidden = useHideOnScroll();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Close the menu on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,box-shadow,translate] duration-500 ease-[var(--ease-out-quint)]",
          hidden && !open && "-translate-y-full",
          scrolled || open ? "bg-bg/88 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-bg",
        )}
      >
        <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn("relative px-3 py-2 text-[0.95rem] transition-colors xl:px-4", isActive(item.href) ? "text-ink" : "text-muted hover:text-ink")}
                  >
                    {item.label}
                    {isActive(item.href) ? (
                      <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-px bg-metal xl:inset-x-4" transition={{ duration: 0.5, ease: EASE }} />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeControl />
            <Button href="/visit#appointment" className="hidden sm:inline-flex">Book a visit</Button>
            <button
              type="button"
              className="relative -mr-2 flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-6">
                <span className={cn("absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-500", open && "translate-y-1.5 rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-500", open && "-translate-y-1.5 -rotate-45")} />
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* Outside <header>: its backdrop-filter would trap a fixed child. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[35] overflow-y-auto bg-bg pt-[calc(var(--header-h)+2rem)] lg:hidden"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Container className="flex min-h-full flex-col pb-28 pt-4">
              <nav aria-label="Mobile">
                <ul className="border-t border-line">
                  {mainNav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      className="border-b border-line"
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn("block py-4 font-display text-[2rem] leading-tight", isActive(item.href) ? "text-metal-strong" : "text-ink")}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 grid gap-3">
                <Button href="/visit#appointment" size="lg">Book a visit</Button>
                <Button href={contactLinks.tel} variant="outline" size="lg">Call {site.contact.phoneDisplay}</Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
