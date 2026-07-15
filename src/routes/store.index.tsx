import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, Cpu, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/store/")({
  head: () => ({
    meta: [
      { title: "Sarkar2.0 Store — Electrical & Electronics" },
      { name: "description", content: "Two separate stores: Electrical for wiring, MCBs, fans, lights, inverters, solar; Electronics for mobiles, laptops, TVs, CCTV, appliances." },
      { property: "og:title", content: "Sarkar2.0 Store — Electrical & Electronics" },
      { property: "og:description", content: "Two independent storefronts under one roof." },
    ],
  }),
  component: StoreHubPage,
});

function StoreHubPage() {
  const { t } = useT();
  const stores = [
    {
      to: "/store/electrical" as const,
      icon: Zap,
      tag: t("Electrical Store"),
      title: t("Electrical"),
      body: t("Wires, cables, MCB, RCCB, switches, DB, fans, lights, motors, stabilizers, inverters, batteries, solar, tools."),
    },
    {
      to: "/store/electronics" as const,
      icon: Cpu,
      tag: t("Electronics Store"),
      title: t("Electronics"),
      body: t("Mobiles, laptops, TVs, CCTV, DVR, NVR, SSD, RAM, appliances, mobile & laptop accessories, components."),
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs uppercase tracking-widest text-white/40">{t("Sarkar2.0 Store")}</p>
        <h1 className="mt-2 font-display text-5xl italic md:text-7xl">
          {t("Pick your")} <em className="not-italic text-white/50">{t("store")}</em>.
        </h1>
        <p className="mt-4 max-w-xl text-white/60">
          {t("Two completely independent storefronts with their own catalog, search, filters, cart, wishlist and orders.")}
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {stores.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="liquid-glass group relative overflow-hidden rounded-3xl p-10"
            >
              <s.icon className="h-8 w-8 text-white/70" />
              <div className="mt-6 text-xs uppercase tracking-widest text-white/40">{s.tag}</div>
              <h2 className="mt-2 font-display text-4xl italic md:text-5xl">{s.title}</h2>
              <p className="mt-3 text-sm text-white/60">{s.body}</p>
              <div className="mt-8 inline-flex items-center gap-2 text-sm text-white/80">
                {t("Enter store")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
