/**
 * @edit-guide
 * Mobile menu state, keyboard dismissal and nested links. Edit shared items in config/navigation.ts; edit interaction here and Tailwind presentation here.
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
    <div className="mobile-navigation tw:block tw:ml-auto tw:min-[1025px]:hidden">
      <button
        ref={trigger}
        className="menu-toggle tw:border-0 tw:text-inherit tw:bg-transparent tw:text-[27px] tw:md:text-[32px] tw:p-2"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="tw:absolute tw:top-full tw:inset-x-0 tw:max-h-[75vh] tw:overflow-auto tw:bg-white tw:text-victory-blue tw:py-[15px] tw:px-[25px] tw:shadow-[0_10px_15px_#0002] tw:[&_ul]:list-none tw:[&_ul]:m-0 tw:[&_ul]:p-0 tw:[&_li_ul]:pl-5 tw:[&_a]:block tw:[&_a]:py-3 tw:[&_a]:px-[10px] tw:[&_a]:no-underline tw:[&_a]:border-b tw:[&_a]:border-solid tw:[&_a]:border-[#eee] tw:[&_a]:border-x-0 tw:[&_a]:border-t-0 tw:[&_summary]:block tw:[&_summary]:py-3 tw:[&_summary]:px-[10px] tw:[&_summary]:border-b tw:[&_summary]:border-solid tw:[&_summary]:border-[#eee] tw:[&_summary]:border-x-0 tw:[&_summary]:border-t-0"
        >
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
