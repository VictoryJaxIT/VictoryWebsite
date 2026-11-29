/**
 * @edit-guide
 * Client-only scroll behavior for the shared header. Edit the scroll threshold here and the compact/dark Tailwind classes here; Header consumes the scrolled data attribute.
 */
"use client";
import { useEffect, useState, type ReactNode } from "react";
export function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 100);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      data-scrolled={scrolled}
      className={`site-header tw:group/header tw:inset-x-0 tw:z-10 tw:text-white ${scrolled ? "is-scrolled tw:fixed tw:top-0 tw:bg-[#1c1c1c] tw:shadow-[0_2px_12px_#0003]" : "tw:absolute tw:bg-[linear-gradient(#23232380,transparent)]"}`}
    >
      {children}
    </header>
  );
}
