/**
 * @edit-guide
 * Team page (/admin/team): see who can use the dashboard, invite new staff by email and remove
 * people who no longer need access. Server side: netlify/functions/admin-staff.mts.
 */
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { api, errorMessage } from "../../lib/api";
import { timeAgo } from "../../lib/format";
import { ui } from "../../lib/ui";
import { Field } from "../../components/Field";
import { PageHeader } from "../../components/PageHeader";

type Member = {
  id: string;
  email: string;
  name: string;
  status: "active" | "invited" | "pending";
  invitedAt: string | null;
  lastSignInAt: string | null;
};

export function TeamPage() {
  const [members, setMembers] = useState<Member[] | null>(null);
  const [currentUserId, setCurrentUserId] = useState("");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [inviting, setInviting] = useState(false);
  const [notice, setNotice] = useState("");

  const load = useCallback(
    () =>
      api<{ items: Member[]; currentUserId: string }>("/api/admin/staff").then(
        (result) => {
          setMembers(result.items);
          setCurrentUserId(result.currentUserId);
        },
        (caught) => setError(errorMessage(caught)),
      ),
    [],
  );

  useEffect(() => {
    void load();
  }, [load]);

  async function invite(event: FormEvent) {
    event.preventDefault();
    setInviting(true);
    setError("");
    setNotice("");
    try {
      await api("/api/admin/staff", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setNotice(
        `Invite sent to ${email.trim()}. They’ll get an email with a link to choose a password.`,
      );
      setEmail("");
      await load();
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setInviting(false);
    }
  }

  async function remove(member: Member) {
    if (
      !window.confirm(
        `Remove ${member.email}? They won’t be able to sign in to the dashboard anymore.`,
      )
    )
      return;
    setError("");
    setNotice("");
    try {
      await api(`/api/admin/staff?id=${encodeURIComponent(member.id)}`, {
        method: "DELETE",
      });
      setNotice(`${member.email} was removed.`);
      setMembers(
        (list) => list?.filter((entry) => entry.id !== member.id) ?? null,
      );
    } catch (caught) {
      setError(errorMessage(caught));
    }
  }

  return (
    <>
      <PageHeader
        title="Team"
        description="Everyone listed here can sign in and change the homepage, announcement and photos. Only people you invite can create an account."
      />

      <form
        onSubmit={invite}
        className={`${ui.card} tw:flex tw:flex-wrap tw:items-end tw:gap-3 tw:p-5 tw:md:p-6`}
      >
        <Field
          label="Invite someone by email"
          className="tw:min-w-[240px] tw:flex-1"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="name@example.com"
          required
        />
        <button
          type="submit"
          className={ui.primary + " tw:py-[11px]"}
          disabled={inviting || !email.trim()}
        >
          {inviting ? "Sending…" : "Send invite"}
        </button>
      </form>

      {notice && (
        <p className={ui.successBox + " tw:mt-4"} role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className={ui.errorBox + " tw:mt-4"} role="alert">
          {error}
        </p>
      )}

      <section
        className={ui.card + " tw:mt-6 tw:overflow-hidden"}
        aria-label="Team members"
      >
        {members === null && !error && (
          <p className="tw:p-5 tw:text-[14px] tw:text-[#6f685c]">
            Loading team…
          </p>
        )}
        {members && (
          <ul className="tw:m-0 tw:list-none tw:p-0">
            {members.map((member) => (
              <li
                key={member.id}
                className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:border-0 tw:border-b tw:border-solid tw:border-[#efe9df] tw:px-5 tw:py-4 tw:last:border-b-0"
              >
                <div className="tw:min-w-0">
                  <p className="tw:truncate tw:text-[15px] tw:font-semibold tw:text-[#1d2a33]">
                    {member.name || member.email}
                    {member.id === currentUserId && (
                      <span className="tw:font-normal tw:text-[#8a8275]">
                        {" "}
                        (you)
                      </span>
                    )}
                  </p>
                  {member.name && (
                    <p className="tw:truncate tw:text-[13px] tw:text-[#6f685c]">
                      {member.email}
                    </p>
                  )}
                </div>
                <div className="tw:flex tw:items-center tw:gap-3">
                  <span
                    className={`tw:rounded-full tw:px-2.5 tw:py-1 tw:text-[12px] tw:font-semibold ${member.status === "active" ? "tw:bg-[#eef8f0] tw:text-[#1f5a2e]" : "tw:bg-[#fdf3df] tw:text-[#8a5a00]"}`}
                  >
                    {member.status === "active"
                      ? member.lastSignInAt
                        ? `Active · signed in ${timeAgo(member.lastSignInAt)}`
                        : "Active"
                      : `Invite sent ${timeAgo(member.invitedAt)}`}
                  </span>
                  {member.id !== currentUserId && (
                    <button
                      type="button"
                      className={
                        ui.danger + " tw:px-3 tw:py-1.5 tw:text-[13px]"
                      }
                      onClick={() => remove(member)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
