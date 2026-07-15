import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useT } from "@/lib/i18n";

const searchSchema = z.object({ mode: z.enum(["login", "signup"]).optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: searchSchema,
  head: () => ({ meta: [{ title: "Sign in — Sarkar2.0" }, { name: "description", content: "Sign in or create your Sarkar2.0 account." }] }),
  component: AuthPage,
});

function AuthPage() {
  const { mode: initialMode } = useSearch({ from: "/auth" });
  const [mode, setMode] = useState<"login" | "signup">(initialMode ?? "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const { t } = useT();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin, data: { full_name: name } },
        });
        if (error) throw error;
        toast.success(t("Account created. You're signed in."));
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success(t("Welcome back."));
      }
      navigate({ to: "/dashboard" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("Something went wrong"));
    } finally {
      setBusy(false);
    }
  }

  async function googleSignIn() {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) {
      toast.error(t("Google sign-in failed"));
      setBusy(false);
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-6 py-16">
        <h1 className="font-display text-5xl italic tracking-tight">
          {mode === "signup" ? t("Create account") : t("Welcome back")}
        </h1>
        <p className="mt-2 text-sm text-white/60">
          {mode === "signup" ? t("Book skilled workers and shop the Sarkar2.0 store.") : t("Sign in to continue.")}
        </p>

        <button
          onClick={googleSignIn}
          disabled={busy}
          className="liquid-glass mt-8 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
        >
          <svg width="16" height="16" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          {t("Continue with Google")}
        </button>

        <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-white/40">
          <div className="h-px flex-1 bg-white/10" /> {t("or")} <div className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          {mode === "signup" && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("Full name")}
              className="liquid-glass rounded-full bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
          )}
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("Email")}
            className="liquid-glass rounded-full bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t("Password")}
            className="liquid-glass rounded-full bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            disabled={busy}
            className="mt-2 rounded-full bg-[#E53935] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {busy ? t("Please wait…") : mode === "signup" ? t("Create account") : t("Sign in")}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setMode((m) => (m === "login" ? "signup" : "login"))}
          className="mt-6 text-center text-sm text-white/60 hover:text-white"
        >
          {mode === "login" ? t("New here? Create an account →") : t("Already have an account? Sign in →")}
        </button>

        <Link to="/" className="mt-8 text-center text-xs text-white/40 hover:text-white">{t("← Back to home")}</Link>
      </main>
      <SiteFooter />
    </div>
  );
}
