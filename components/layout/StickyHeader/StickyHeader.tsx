/**
 * @edit-guide
 * Client-only scroll behavior for the shared header. Edit the scroll threshold here and the compact/dark appearance in StickyHeader.css.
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
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      {children}
    </header>
  );
}
