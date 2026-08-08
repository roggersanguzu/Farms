"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "./logo";
import Link from "next/link";
import { useAuth } from "./auth-provider";
import { Eye, EyeOff } from "lucide-react";
export function Login({ staff = false }: { staff?: boolean }) {
  const router = useRouter();
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    try {
      const user =
        mode === "login"
          ? await login(String(form.get("email")), String(form.get("password")))
          : await register({
              name: String(form.get("name")),
              email: String(form.get("email")),
              phone: String(form.get("phone") || ""),
              password: String(form.get("password")),
            });
      router.push(
        user.role === "MANAGER" || user.role === "SUPER_ADMIN"
          ? "/portal/manager"
          : user.role === "WORKER"
            ? "/portal/worker"
            : "/portal/buyer",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="portal">
      <div className="auth-card">
        <Logo />
        <span className="eyebrow" style={{ display: "block", marginTop: 35 }}>
          {staff ? "Secure staff access" : "Buyer account"}
        </span>
        <h1>{mode === "login" ? "Welcome back." : "Create buyer account."}</h1>
        <p className="muted-note">
          {staff
            ? "Managers and workers are directed to the correct role portal."
            : "Register to prepare orders and manage your purchasing activity."}
        </p>
        <form onSubmit={submit}>
          {mode === "register" && (
            <>
              <div className="field">
                <label>Full name</label>
                <input name="name" required minLength={2} />
              </div>
              <div className="field">
                <label>Phone (optional)</label>
                <input name="phone" />
              </div>
            </>
          )}
          <div className="field">
            <label>Email address</label>
            <input name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label>Password</label>
            <div className="password-input">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={mode === "register" ? 10 : 1}
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="cta" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "login"
                ? "Sign in securely"
                : "Create account"}
          </button>
        </form>
        {!staff && (
          <button
            className="mode-switch"
            onClick={() => {
              setError("");
              setMode(mode === "login" ? "register" : "login");
            }}
          >
            {mode === "login"
              ? "New buyer? Create an account"
              : "Already registered? Sign in"}
          </button>
        )}
        <Link className="text-link" href="/">
          Back to website
        </Link>
      </div>
    </main>
  );
}
