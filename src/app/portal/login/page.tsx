import type { Metadata } from "next";
import { signInClient, signUpClient, signInWithMagicLink } from "../actions";
import styles from "@/components/auth/AuthCard.module.css";

export const metadata: Metadata = {
  title: "Client login",
  robots: { index: false, follow: false },
};

export default async function PortalLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; notice?: string; mode?: string }>;
}) {
  const { error, notice, mode } = await searchParams;
  const isSignUp = mode === "signup";

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <span className={styles.eyebrow}>Geegee Co</span>
        <h1 className={styles.title}>
          {isSignUp ? "Create your account" : "Client sign in"}
        </h1>

        {error && <p className={styles.error}>{error}</p>}
        {notice && <p className={styles.notice}>{notice}</p>}

        {isSignUp ? (
          <form action={signUpClient}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="fullName">
                Name
              </label>
              <input
                className={styles.input}
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                Email
              </label>
              <input
                className={styles.input}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Password
              </label>
              <input
                className={styles.input}
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            <button className={styles.submit} type="submit">
              Create account
            </button>
          </form>
        ) : (
          <>
            <form action={signInClient}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  Email
                </label>
                <input
                  className={styles.input}
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="password">
                  Password
                </label>
                <input
                  className={styles.input}
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </div>
              <button className={styles.submit} type="submit">
                Sign in
              </button>
            </form>

            <form action={signInWithMagicLink}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="magic-email">
                  Or get a one-time sign-in link
                </label>
                <input
                  className={styles.input}
                  id="magic-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <button className={styles.secondary} type="submit">
                Email me a sign-in link
              </button>
            </form>
          </>
        )}

        <p className={styles.switchRow}>
          {isSignUp ? (
            <>
              Already have an account? <a href="/portal/login">Sign in</a>
            </>
          ) : (
            <>
              New client? <a href="/portal/login?mode=signup">Create an account</a>
            </>
          )}
        </p>
      </div>
    </main>
  );
}
