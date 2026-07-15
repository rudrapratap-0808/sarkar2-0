import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Search, ShieldCheck, Sparkles, Zap, Wrench, MapPin, Store, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SARKAR_TAGLINE } from "@/lib/tagline";
import { useT } from "@/lib/i18n";

import heroVideoAsset from "@/assets/hero-workers.mp4.asset.json";
import heroFallback from "@/assets/hero-workers-fallback.jpg";

const HERO_VIDEO = heroVideoAsset.url;
const HERO_FALLBACK = heroFallback;

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const { t } = useT();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [enableVideo, setEnableVideo] = useState(false);

  useEffect(() => {
    // Detect slow connections / data-saver — skip the video, keep the poster.
    const nav = navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean };
    };
    const c = nav.connection;
    const slow =
      c?.saveData ||
      (c?.effectiveType && ["slow-2g", "2g", "3g"].includes(c.effectiveType));
    if (slow) return;
    // Defer video mount until after first paint for perf.
    const t = setTimeout(() => setEnableVideo(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const fade = (from: number, to: number, ms: number) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / ms);
        v.style.opacity = String(from + (to - from) * p);
        if (p < 1) rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };
    const onCanPlay = () => { v.play().catch(() => {}); fade(0, 1, 600); };
    const onEnded = () => {
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("ended", onEnded);
    return () => {
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("ended", onEnded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enableVideo]);

  return (
    <div className="min-h-screen bg-black text-white transition-colors duration-500">
      {/* Hero */}
      <section className="relative flex min-h-screen flex-col overflow-hidden">
        {/* Fallback poster (also shown on slow connections) */}
        <img
          src={HERO_FALLBACK}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {enableVideo && (
          <video
            ref={videoRef}
            src={HERO_VIDEO}
            poster={HERO_FALLBACK}
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ opacity: 0, transition: "opacity 600ms ease" }}
          />
        )}
        {/* Theme-aware overlay: dark in dark mode, light in light mode */}
        <div className="hero-overlay absolute inset-0 transition-colors duration-500" />
        <div className="relative z-20">
          <SiteHeader />
        </div>


        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
          <p lang="hi" className="font-display text-xl italic leading-snug text-white/80 md:text-2xl">
            {SARKAR_TAGLINE}
          </p>

          <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-white md:text-7xl lg:text-8xl">
            {t("Every mistri, one platform.")}
          </h1>

          <p className="mt-5 max-w-xl text-sm text-white/70 md:text-base">
            {t("Verified electricians, plumbers, painters, mechanics and every skilled worker in your district — plus a full electrical & electronics store.")}
          </p>

          <HeroSearch />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/workers" className="liquid-glass rounded-full px-6 py-3 text-sm font-medium text-white">
              {t("Browse workers")}
            </Link>
            <Link
              to="/register-worker"
              className="rounded-full bg-[#E53935] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(229,57,53,0.6)] transition-transform hover:scale-[1.02]"
            >
              {t("Register as worker")}
            </Link>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-center gap-6 pb-10 text-xs text-white/50">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> {t("Admin verified")}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {t("All UP districts")}</span>
          <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> {t("Free to browse")}</span>
        </div>
      </section>

      <CategoriesSection />
      <StoreTeaserSection />
      <HowItWorksSection />
      <SiteFooter />
    </div>
  );
}

function HeroSearch() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const { t } = useT();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigate({ to: "/workers", search: { q } });
      }}
      className="liquid-glass mt-8 flex w-full max-w-xl items-center gap-2 rounded-full py-2 pl-5 pr-2"
    >
      <Search className="h-4 w-4 text-white/50" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("Search by profession, city or district…")}
        className="flex-1 bg-transparent py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
      />
      <button
        type="submit"
        aria-label={t("Search")}
        className="rounded-full bg-white p-2.5 text-black transition-transform hover:scale-105"
      >
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

function CategoriesSection() {
  const { t, lang } = useT();
  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await supabase
        .from("worker_categories")
        .select("id,name,name_hi,sort_order")
        .eq("is_active", true)
        .order("sort_order");
      return data ?? [];
    },
  });

  return (
    <section className="border-t border-white/10 bg-black px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/40">{t("Categories")}</p>
            <h2 className="mt-2 font-display text-4xl italic tracking-tight text-white md:text-6xl">
              {t("Whatever you need")} <em className="not-italic text-white/50">{t("fixed")}</em>{lang === "hi" ? "" : "."}
            </h2>
          </div>
          <Link to="/workers" className="hidden text-sm text-white/60 hover:text-white md:inline">
            {t("View all →")}
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {(data ?? []).map((c) => (
            <Link
              key={c.id}
              to="/workers"
              search={{ q: c.name }}
              className="liquid-glass group flex flex-col rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
            >
              <Wrench className="h-5 w-5 text-white/60 group-hover:text-white" />
              <div className="mt-6">
                <div className="text-sm font-medium text-white">
                  {lang === "hi" && c.name_hi ? c.name_hi : c.name}
                </div>
                {c.name_hi && lang === "en" && (
                  <div className="text-xs text-white/40" lang="hi">{c.name_hi}</div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoreTeaserSection() {
  const { t } = useT();
  const cards = [
    {
      to: "/store/electrical" as const,
      tag: t("Sarkar2.0 Store"),
      title: t("Electrical"),
      body: t("Wires, switches, MCBs, fans, lights, inverters, solar — every electrical essential in one shelf."),
      icon: Zap,
    },
    {
      to: "/store/electronics" as const,
      tag: t("Sarkar2.0 Store"),
      title: t("Electronics"),
      body: t("Mobiles, laptops, TVs, CCTV, appliances and components — shop with confidence."),
      icon: Store,
    },
  ];
  return (
    <section className="bg-black px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.title}
            to={c.to}
            className="liquid-glass group relative overflow-hidden rounded-3xl p-8 md:p-10"
          >
            <div className="text-xs uppercase tracking-widest text-white/40">{c.tag}</div>
            <h3 className="mt-3 font-display text-5xl italic text-white md:text-6xl">{c.title}</h3>
            <p className="mt-4 max-w-md text-sm text-white/60">{c.body}</p>
            <div className="mt-8 inline-flex items-center gap-2 text-sm text-white/80">
              {t("Enter store")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
            <c.icon className="absolute -bottom-6 -right-6 h-40 w-40 text-white/[0.04]" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const { t } = useT();
  const steps = [
    { icon: Search, title: t("Search"), body: t("Pick your district, city, area and worker category.") },
    { icon: Users, title: t("Choose"), body: t("Compare ratings, experience and charges. Only admin-verified profiles.") },
    { icon: ShieldCheck, title: t("Book & pay"), body: t("Call, WhatsApp or book. Rate the work and keep a permanent history.") },
  ];
  return (
    <section className="border-t border-white/10 bg-black px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-widest text-white/40">{t("How it works")}</p>
        <h2 className="mt-2 font-display text-4xl italic tracking-tight text-white md:text-6xl">
          {t("Three")} <em className="not-italic text-white/50">{t("simple")}</em> {t("steps.")}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="liquid-glass rounded-3xl p-8">
              <div className="text-xs text-white/40">0{i + 1}</div>
              <s.icon className="mt-6 h-6 w-6 text-white/80" />
              <h3 className="mt-4 text-xl text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-white/60">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

