/**
 * @edit-guide
 * Staff invite and password-reset emails link to the site's home page. This sends those links on
 * to the staff dashboard, where AdminShell finishes the sign-in. It renders nothing.
 */
"use client";

import { useEffect } from "react";

const authHash =
  /^#(invite_token|recovery_token|confirmation_token|email_change_token|access_token)=/;

export function AuthHashRedirect() {
  useEffect(() => {
    const { hash, pathname } = window.location;
    if (authHash.test(hash) && !pathname.startsWith("/admin")) {
      window.location.replace("/admin/" + hash);
    }
  }, []);
  return null;
}
