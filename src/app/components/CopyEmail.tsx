"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Copy failed. Select the email address to copy it manually.");
    }
  }

  return (
    <>
      <button
        aria-label={"Copy email address " + email}
        className="copy-email"
        type="button"
        onClick={copyEmail}
      >
        Copy email
      </button>
      <p className="copy-status" role="status">
        {status}
      </p>
    </>
  );
}
