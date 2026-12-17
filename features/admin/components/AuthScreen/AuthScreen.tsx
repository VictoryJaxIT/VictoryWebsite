/**
 * @edit-guide
 * Staff sign-in screens: log in, forgot password, accept an invite and set a new password.
 * Uses @netlify/identity in the browser; AdminShell decides which screen to show.
 */
"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  acceptInvite,
  AuthError,
  login,
  requestPasswordRecovery,
  updateUser,
} from "@netlify/identity";
import { ui } from "../../lib/ui";
import { Field } from "../Field";

export type AuthMode =
  | { kind: "login"; notice?: string }
  | { kind: "forgot" }
  | { kind: "invite"; token: string }
  | { kind: "reset" };

function friendly(error: unknown) {
  if (error instanceof AuthError) {
    if (error.status === 401 || error.status === 400)
      return "That email and password don’t match. Please try again.";
    if (error.status === 422)
      return "Please choose a longer password (at least 8 characters).";
    if (error.status === 429)
      return "Please wait a few minutes before trying again, and check your inbox for an earlier email.";
    if (error.status === 404)
      return "This link has expired or was already used. Ask a team member to send a new invite.";
    return error.message;
  }
  return "Something went wrong. Please try again.";
}

function Panel({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tw:grid tw:min-h-screen tw:place-items-center tw:bg-[#142f3f] tw:bg-[radial-gradient(ellipse_at_top,#1f4a61,transparent_60%)] tw:px-4 tw:py-10">
      <div className="tw:w-full tw:max-w-[420px]">
        <p className="tw:mb-5 tw:text-center tw:font-label tw:text-[12px] tw:font-semibold tw:tracking-[0.18em] tw:text-victory-gold tw:uppercase">
          Victory Lutheran · Staff
        </p>
        <div className={ui.card + " tw:p-7 tw:md:p-8"}>
          <h1 className={ui.pageTitle + " tw:text-[28px] tw:md:text-[30px]"}>
            {title}
          </h1>
          {intro && <p className={ui.lead + " tw:mb-5"}>{intro}</p>}
          {children}
        </div>
        <p className="tw:mt-5 tw:text-center tw:text-[13px]">
          <Link
            className="tw:text-white/80 tw:hover:text-victory-gold"
            href="/"
          >
            ← Back to the website
          </Link>
        </p>
      </div>
    </div>
  );
}

export function AuthScreen({
  mode,
  setMode,
  onSignedIn,
}: {
  mode: AuthMode;
  setMode: (mode: AuthMode) => void;
  onSignedIn: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function run(event: FormEvent, action: () => Promise<void>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (caught) {
      setError(friendly(caught));
    } finally {
      setBusy(false);
    }
  }

  const errorBox = error && (
    <p className={ui.errorBox + " tw:mb-4"} role="alert">
      {error}
    </p>
  );
  const submit = (label: string) => (
    <button
      type="submit"
      className={ui.primary + " tw:mt-2 tw:w-full tw:py-3"}
      disabled={busy}
    >
      {busy ? "Please wait…" : label}
    </button>
  );

  if (mode.kind === "invite" || mode.kind === "reset") {
    const invite = mode.kind === "invite";
    return (
      <Panel
        title={invite ? "Set up your account" : "Choose a new password"}
        intro={
          invite
            ? "You’ve been invited to help manage the Victory website. Choose a password to finish."
            : "Enter a new password for your staff account."
        }
      >
        <form
          className="tw:grid tw:gap-4"
          onSubmit={(event) =>
            run(event, async () => {
              if (password.length < 8)
                throw new AuthError(
                  "Please choose a password with at least 8 characters.",
                );
              if (invite) {
                await acceptInvite(mode.token, password);
                if (name.trim())
                  await updateUser({ data: { full_name: name.trim() } });
              } else {
                await updateUser({ password });
              }
              onSignedIn();
            })
          }
        >
          {errorBox}
          {invite && (
            <Field
              label="Your name"
              hint="Shown to other staff next to the changes you make."
              value={name}
              onChange={setName}
              maxLength={80}
            />
          )}
          <Field
            label="Password"
            hint="At least 8 characters."
            type="password"
            value={password}
            onChange={setPassword}
            required
          />
          {submit(invite ? "Create account" : "Save new password")}
        </form>
      </Panel>
    );
  }

  if (mode.kind === "forgot") {
    return (
      <Panel
        title="Reset your password"
        intro="Enter your email and we’ll send you a link to choose a new password."
      >
        {sent ? (
          <>
            <p className={ui.successBox}>
              If that address has a staff account, a reset link is on its way.
              Check your inbox (and spam folder).
            </p>
            <button
              type="button"
              className={ui.secondary + " tw:mt-4 tw:w-full"}
              onClick={() => setMode({ kind: "login" })}
            >
              Back to sign in
            </button>
          </>
        ) : (
          <form
            className="tw:grid tw:gap-4"
            onSubmit={(event) =>
              run(event, async () => {
                await requestPasswordRecovery(email.trim());
                setSent(true);
              })
            }
          >
            {errorBox}
            <Field
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              required
            />
            {submit("Send reset link")}
            <button
              type="button"
              className={ui.ghost + " tw:justify-self-center"}
              onClick={() => setMode({ kind: "login" })}
            >
              Back to sign in
            </button>
          </form>
        )}
      </Panel>
    );
  }

  return (
    <Panel
      title="Staff sign in"
      intro="Sign in to update photos, the homepage slideshow and announcements."
    >
      <form
        className="tw:grid tw:gap-4"
        onSubmit={(event) =>
          run(event, async () => {
            await login(email.trim(), password);
            onSignedIn();
          })
        }
      >
        {mode.notice && <p className={ui.successBox}>{mode.notice}</p>}
        {errorBox}
        <Field
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          required
        />
        <Field
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          required
        />
        {submit("Sign in")}
        <button
          type="button"
          className={ui.ghost + " tw:justify-self-center"}
          onClick={() => setMode({ kind: "forgot" })}
        >
          Forgot your password?
        </button>
      </form>
      <p className={ui.hint + " tw:mt-4 tw:text-center"}>
        Accounts are by invitation only. Ask a team member for an invite.
      </p>
    </Panel>
  );
}
