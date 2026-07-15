import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X, LogOut, Sun, Moon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SARKAR_LOGO_URL } from "@/lib/logo";
import { SARKAR_NAME } from "@/lib/tagline";
import { useT } from "@/lib/i18n";
import { LanguageToggle } from "@/components/language-toggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<{ email?: string } | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const navigate = useNavigate();
  const { t } = useT();

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as "dark" | "light" | null) ?? "dark";
    setTheme(saved);
    document.documentElement.classList.toggle("light", saved === "light");
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
  }


  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setSession({ email: data.session.user.email });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s ? { email: s.user.email } : null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  const links = [
    { to: "/workers", label: "Find Workers" },
    { to: "/register-worker", label: "Join as Worker" },
    { to: "/store", label: "Store" },
    { to: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-40 px-4 py-4">
      <div className="liquid-glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={SARKAR_LOGO_URL} alt={SARKAR_NAME} className="h-9 w-9 rounded-md object-contain" />
          <span className="font-display text-xl italic tracking-tight text-white">{SARKAR_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-white/70 transition-colors hover:text-white"
              activeProps={{ className: "text-white" }}
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          <button
            onClick={toggleTheme}
            aria-label={t("Toggle theme")}
            className="liquid-glass flex h-8 w-8 items-center justify-center rounded-full text-white"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <Link
            to="/store"
            className="liquid-glass flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> {t("Store")}
          </Link>
          {session ? (
            <>
              <Link to="/dashboard" className="text-sm text-white/80 hover:text-white">
                {t("Dashboard")}
              </Link>
              <button
                onClick={signOut}
                className="liquid-glass flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium text-white"
              >
                <LogOut className="h-3.5 w-3.5" /> {t("Sign out")}
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" search={{ mode: "signup" as const }} className="text-sm text-white/80 hover:text-white">
                {t("Sign up")}
              </Link>
              <Link
                to="/auth"
                className="liquid-glass rounded-full px-5 py-1.5 text-xs font-medium text-white"
              >
                {t("Login")}
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle compact />
          <button
            onClick={toggleTheme}
            aria-label={t("Toggle theme")}
            className="liquid-glass rounded-full p-2 text-white"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="liquid-glass rounded-full p-2 text-white"
            aria-label={t("Toggle menu")}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

      </div>

      {open && (
        <div className="liquid-glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5"
            >
              {t(l.label)}
            </Link>
          ))}
          {session ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5">{t("Dashboard")}</Link>
              <button onClick={signOut} className="rounded-lg px-3 py-2 text-left text-sm text-white/80 hover:bg-white/5">{t("Sign out")}</button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5">{t("Login / Sign up")}</Link>
          )}
        </div>
      )}
    </header>
  );
}
