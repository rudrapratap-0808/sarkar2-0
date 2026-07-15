import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Bell, Cpu, Mail, Sparkles, User, Zap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useT } from "@/lib/i18n";

export function StoreComingSoon() {
  const { t } = useT();
  const [showNotify, setShowNotify] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "" });
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    const contact = form.contact.trim();

    if (!name || name.length < 2) {
      setError(t("Please enter your full name."));
      return;
    }
    if (!contact) {
      setError(t("Please enter your mobile number or email."));
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+]?[\d\s\-]{7,15}$/;
    if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
      setError(t("Please enter a valid mobile number or email address."));
      return;
    }

    setError(null);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-6 py-20 text-center md:py-28">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E53935]/10 blur-[100px]" />
          <div className="absolute left-1/3 top-1/3 h-48 w-48 rounded-full bg-blue-500/10 blur-[80px]" />
        </div>

        {/* Icon cluster */}
        <div className="relative mb-8 flex h-28 w-28 items-center justify-center rounded-3xl liquid-glass md:h-32 md:w-32">
          <div className="absolute inset-0 flex items-center justify-center">
            <Zap className="h-12 w-12 text-[#E53935] md:h-14 md:w-14" />
          </div>
          <div className="absolute -right-3 -top-3 rounded-full bg-black p-2 shadow-lg ring-1 ring-white/10 md:-right-4 md:-top-4">
            <Cpu className="h-5 w-5 text-white/80 md:h-6 md:w-6" />
          </div>
          <Sparkles className="absolute -bottom-2 -left-2 h-5 w-5 text-white/40" />
        </div>

        <p className="text-xs uppercase tracking-widest text-white/40">{t("Sarkar2.0 Store")}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl italic leading-tight md:text-6xl">
          {t("Electrical & Electronics Store –")} <span className="text-[#E53935]">{t("Coming Soon")}</span>
        </h1>
        <p className="mt-6 max-w-xl text-sm text-white/60 md:text-base">
          {t("We're working hard to bring you a complete range of high-quality electrical and electronics products. Stay tuned for our grand launch!")}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <button
            onClick={() => setShowNotify(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#E53935] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(229,57,53,0.6)] transition-transform hover:scale-[1.02]"
          >
            <Bell className="h-4 w-4" /> {t("Notify Me")}
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full liquid-glass px-7 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
          >
            <ArrowLeft className="h-4 w-4" /> {t("Back to Home")}
          </Link>
        </div>

        {/* Notify modal */}
        {showNotify && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setShowNotify(false)}
          >
            <div
              className="w-full max-w-md rounded-3xl liquid-glass p-6 text-left md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {!submitted ? (
                <>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E53935]/20">
                      <Bell className="h-5 w-5 text-[#E53935]" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl italic text-white">{t("Get notified")}</h3>
                      <p className="text-xs text-white/50">{t("Be the first to know when we launch.")}</p>
                    </div>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs text-white/70">
                        <User className="h-3.5 w-3.5" /> {t("Full name")}
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder={t("Enter your name")}
                        maxLength={80}
                        className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#E53935]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs text-white/70">
                        <Mail className="h-3.5 w-3.5" /> {t("Mobile or email")}
                      </label>
                      <input
                        type="text"
                        value={form.contact}
                        onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                        placeholder={t("Enter mobile number or email")}
                        maxLength={120}
                        className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#E53935]"
                      />
                    </div>
                    {error && <p className="text-xs text-[#E53935]">{error}</p>}
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#E53935] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
                    >
                      {t("Notify Me")}
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">
                    <Sparkles className="h-7 w-7 text-green-400" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl italic text-white">{t("You're on the list!")}</h3>
                  <p className="mt-2 text-sm text-white/60">
                    Thanks {form.name.trim()}. We'll notify you at {form.contact.trim()} when the store goes live.
                  </p>
                  <button
                    onClick={() => {
                      setShowNotify(false);
                      setSubmitted(false);
                      setForm({ name: "", contact: "" });
                    }}
                    className="mt-6 rounded-full liquid-glass px-6 py-2 text-sm text-white"
                  >
                    {t("Close")}
                  </button>
                </div>
              )}
              <button
                onClick={() => setShowNotify(false)}
                className="absolute right-4 top-4 rounded-full p-2 text-white/50 hover:text-white"
                aria-label={t("Close")}
              >
                <span className="sr-only">{t("Close")}</span>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
