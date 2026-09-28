/**
 * @edit-guide
 * Mobile menu state, keyboard dismissal and nested links. Edit shared items in config/navigation.ts; edit interaction here and presentation in MobileNavigation.css.
 */
"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navigation } from "@/config/navigation";
export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <div className="mobile-navigation">
      <button
        ref={trigger}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile navigation">
          <ul>
            {navigation.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <details>
                    <summary>{item.label}</summary>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            onClick={() => setOpen(false)}
                            href={child.href}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link onClick={() => setOpen(false)} href={item.href!}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
