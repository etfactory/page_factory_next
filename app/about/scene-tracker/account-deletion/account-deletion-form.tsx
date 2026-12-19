"use client";

/** 등록 이메일·비밀번호 재확인 기반 공개 계정 삭제 폼 */
import { FormEvent, useState } from "react";

import styles from "./account-deletion.module.css";
import type { AccountDeletionFormCopy } from "./content/types";

type AccountDeletionFormProps = {
  apiBaseUrl: string | null;
  copy: AccountDeletionFormCopy;
};

export default function AccountDeletionForm({
  apiBaseUrl,
  copy,
}: AccountDeletionFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** HTTPS API 계정 삭제 요청 */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!apiBaseUrl) {
      setError(copy.notConfigured);
      return;
    }
    if (!confirmed) {
      setError(copy.confirmRequired);
      return;
    }

    setPending(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/account-deletion`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        cache: "no-store",
        credentials: "omit",
      });

      if (!response.ok) {
        setError(copy.rejected);
        return;
      }

      setPassword("");
      setCompleted(true);
    } catch {
      // Network failure: the browser's own error text is not localized.
      setError(copy.failed);
    } finally {
      setPending(false);
    }
  };

  if (completed) {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <span aria-hidden="true">✓</span>
        <h2>{copy.successTitle}</h2>
        <p>{copy.successBody}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="deletion-email">{copy.emailLabel}</label>
        <input
          id="deletion-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          maxLength={254}
          placeholder={copy.emailPlaceholder}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="deletion-password">{copy.passwordLabel}</label>
        <input
          id="deletion-password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          maxLength={128}
          placeholder={copy.passwordPlaceholder}
        />
      </div>

      <label className={styles.confirmation}>
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(event) => setConfirmed(event.target.checked)}
        />
        <span>{copy.confirmation}</span>
      </label>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <button
        className={styles.deleteButton}
        type="submit"
        disabled={pending || !email || !password || !confirmed}
      >
        {pending ? copy.submitting : copy.submit}
      </button>

      <p className={styles.securityNote}>
        {copy.securityBefore}
        <strong>etfactory.dev</strong>
        {copy.securityAfter}
      </p>
    </form>
  );
}
