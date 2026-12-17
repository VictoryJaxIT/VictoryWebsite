/**
 * @edit-guide
 * Staff dashboard frame: signs staff in (including invite and password-reset links), then shows
 * the sidebar and the current dashboard page. Menu items live in `navItems` below.
 */
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AuthError,
  getUser,
  handleAuthCallback,
  logout,
  onAuthChange,
  type User,
} from "@netlify/identity";
import { SIGNED_OUT_EVENT } from "../../lib/api";
import { AdminUserContext, displayName } from "../../lib/session";
import { AuthScreen, type AuthMode } from "../AuthScreen";
import styles from "./AdminShell.module.css";

const navItems = [
  { href: "/admin", label: "Overview", icon: "⌂" },
  { href: "/admin/homepage", label: "Homepage slideshow", icon: "▣" },
  { href: "/admin/photos", label: "Photo library", icon: "◩" },
  { href: "/admin/announcement", label: "Announcement banner", icon: "✦" },
  { href: "/admin/team", label: "Team", icon: "☺" },
];

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  return href === "/admin" ? path === "/admin" : path.startsWith(href);
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  // Kept after a session expires so open editors (and unsaved changes) stay on screen behind the sign-in.
  const [lastUser, setLastUser] = useState<User | null>(null);
  const [mode, setMode] = useState<AuthMode>({ kind: "login" });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await handleAuthCallback();
        if (result?.type === "invite" && result.token)
          setMode({ kind: "invite", token: result.token });
        if (result?.type === "recovery") setMode({ kind: "reset" });
      } catch (error) {
        setMode({
          kind: "login",
          notice:
            error instanceof AuthError
              ? "That link has expired or was already used. Sign in, or ask a team member for a new invite."
              : undefined,
        });
      }
      const current = await getUser();
      if (!cancelled) {
        setUser(current);
        setReady(true);
      }
    })();
    const stop = onAuthChange((_event, next) => setUser(next));
    const signedOut = () => {
      setUser(null);
      setMode({
        kind: "login",
        notice:
          "Your session ended. Sign in again to keep working — your unsaved changes are still here.",
      });
    };
    window.addEventListener(SIGNED_OUT_EVENT, signedOut);
    return () => {
      cancelled = true;
      stop();
      window.removeEventListener(SIGNED_OUT_EVENT, signedOut);
    };
  }, []);

  if (user && user !== lastUser) setLastUser(user);

  if (!ready) {
    return (
      <div
        className={`${styles.shell} tw:grid tw:min-h-screen tw:place-items-center tw:bg-[#142f3f] tw:text-white/80`}
      >
        <p className="tw:text-[15px]">Loading the staff dashboard…</p>
      </div>
    );
  }

  const authScreen = (
    <AuthScreen
      mode={mode}
      setMode={setMode}
      onSignedIn={async () => {
        setUser(await getUser());
        setMode({ kind: "login" });
      }}
    />
  );
  const sessionExpired =
    !user &&
    !!lastUser &&
    mode.kind === "login" &&
    !!mode.notice?.startsWith("Your session");
  const staff = user ?? (sessionExpired ? lastUser : null);

  if (!staff || mode.kind === "invite" || mode.kind === "reset") {
    return <div className={styles.shell}>{authScreen}</div>;
  }

  const nav = (
    <nav aria-label="Dashboard" className="tw:grid tw:gap-1">
      {navItems.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`tw:flex tw:items-center tw:gap-3 tw:rounded-xl tw:px-3 tw:py-2.5 tw:text-[14.5px] tw:font-semibold tw:no-underline ${active ? "tw:bg-white/12 tw:text-white" : "tw:text-white/75 tw:hover:bg-white/6 tw:hover:text-white"}`}
          >
            <span
              aria-hidden="true"
              className={`tw:grid tw:size-7 tw:place-items-center tw:rounded-lg tw:text-[14px] ${active ? "tw:bg-victory-gold tw:text-[#142f3f]" : "tw:bg-white/8"}`}
            >
              {item.icon}
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <AdminUserContext.Provider value={staff}>
      <div
        className={`${styles.shell} tw:min-h-screen tw:font-body tw:text-[#1d2a33] tw:md:grid tw:md:grid-cols-[260px_1fr]`}
      >
        <aside className="tw:bg-[#142f3f] tw:text-white tw:md:sticky tw:md:top-0 tw:md:flex tw:md:h-screen tw:md:flex-col tw:md:px-4 tw:md:py-6">
          <div className="tw:flex tw:items-center tw:justify-between tw:px-4 tw:py-3 tw:md:mb-8 tw:md:px-3 tw:md:py-0">
            <Link href="/admin" className="tw:no-underline">
              <span className="tw:block tw:font-heading tw:text-[21px] tw:font-semibold tw:leading-tight tw:text-white">
                Victory Lutheran
              </span>
              <span className="tw:block tw:font-label tw:text-[11px] tw:font-semibold tw:tracking-[0.18em] tw:text-victory-gold tw:uppercase">
                Staff dashboard
              </span>
            </Link>
            <button
              type="button"
              className="tw:rounded-lg tw:border tw:border-solid tw:border-white/25 tw:bg-transparent tw:px-3 tw:py-1.5 tw:text-[14px] tw:text-white tw:md:hidden"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
          <div
            className={`${menuOpen ? "tw:block" : "tw:hidden"} tw:px-3 tw:pb-4 tw:md:flex tw:md:flex-1 tw:md:flex-col tw:md:px-0 tw:md:pb-0`}
          >
            {nav}
            <div className="tw:mt-6 tw:border-0 tw:border-t tw:border-solid tw:border-white/12 tw:pt-4 tw:md:mt-auto">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="tw:block tw:rounded-lg tw:px-3 tw:py-2 tw:text-[14px] tw:text-white/75 tw:no-underline tw:hover:text-victory-gold"
              >
                View website ↗
              </a>
              <div className="tw:mt-2 tw:flex tw:items-center tw:justify-between tw:gap-2 tw:px-3">
                <span className="tw:min-w-0">
                  <span className="tw:block tw:truncate tw:text-[14px] tw:font-semibold">
                    {displayName(staff)}
                  </span>
                  <span className="tw:block tw:truncate tw:text-[12px] tw:text-white/60">
                    {staff.email}
                  </span>
                </span>
                <button
                  type="button"
                  className="tw:shrink-0 tw:rounded-lg tw:border tw:border-solid tw:border-white/25 tw:bg-transparent tw:px-2.5 tw:py-1 tw:text-[12.5px] tw:text-white tw:hover:border-victory-gold tw:hover:text-victory-gold"
                  onClick={async () => {
                    await logout().catch(() => null);
                    setUser(null);
                    setLastUser(null);
                    setMode({
                      kind: "login",
                      notice: "You’ve been signed out.",
                    });
                  }}
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </aside>
        <main
          id="content"
          className="tw:min-w-0 tw:px-4 tw:pt-8 tw:md:px-10 tw:md:pt-10"
        >
          <div className="tw:mx-auto tw:max-w-[1100px] tw:pb-10">
            {children}
          </div>
        </main>
      </div>
      {sessionExpired && (
        <div
          className="tw:fixed tw:inset-0 tw:z-50 tw:overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Sign in again"
        >
          {authScreen}
        </div>
      )}
    </AdminUserContext.Provider>
  );
}
