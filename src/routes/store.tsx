import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, Cpu, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/store")({
  head: () => ({
    meta: [
      { title: "Sarkar2.0 Store — Electrical & Electronics" },
      { name: "description", content: "Shop electrical and electronics essentials from Sarkar2.0." },
    ],
  }),
  component: StorePage,
});

function StorePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs uppercase tracking-widest text-white/40">Sarkar2.0 Store</p>
        <h1 className="mt-2 font-display text-5xl italic md:text-7xl">
          Shop <em className="not-italic text-white/50">smart</em>.
        </h1>
        <p className="mt-4 max-w-xl text-white/60">
          Two completely separate storefronts — Electrical for wiring, switches, MCBs, fans, lights, inverters, solar — and Electronics for mobiles, laptops, TVs, CCTV, appliances and components. Product catalogue rolling out shortly.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { icon: Zap, title: "Electrical Store", body: "Wires, cables, MCB, RCCB, switches, DB, fans, lights, motors, stabilizers, inverters, batteries, solar, tools." },
            { icon: Cpu, title: "Electronics Store", body: "Mobiles, laptops, TVs, CCTV, DVR, NVR, SSD, RAM, appliances, mobile & laptop accessories, components." },
          ].map((c) => (
            <div key={c.title} className="liquid-glass relative overflow-hidden rounded-3xl p-10">
              <c.icon className="h-8 w-8 text-white/70" />
              <h2 className="mt-6 font-display text-4xl italic md:text-5xl">{c.title}</h2>
              <p className="mt-3 text-sm text-white/60">{c.body}</p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-widest text-white/50">
                <Sparkles className="h-3 w-3" /> Coming soon
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Link to="/" className="text-sm text-white/60 hover:text-white">← Back to home</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
