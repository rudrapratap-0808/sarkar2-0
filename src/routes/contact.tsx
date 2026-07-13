import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Mail } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SARKAR_TAGLINE } from "@/lib/tagline";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Sarkar2.0" }, { name: "description", content: "Get in touch with Sarkar2.0 — phone, WhatsApp, email." }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-xs uppercase tracking-widest text-white/40">Contact</p>
        <h1 className="mt-2 font-display text-5xl italic md:text-7xl">Say <em className="not-italic text-white/50">hello</em>.</h1>
        <p className="mt-4 font-display text-lg italic text-white/70" lang="hi">{SARKAR_TAGLINE}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <a href="tel:9358730877" className="liquid-glass rounded-2xl p-6 hover:-translate-y-0.5 transition-transform">
            <Phone className="h-5 w-5 text-white/70" />
            <div className="mt-4 text-xs uppercase tracking-widest text-white/40">Phone</div>
            <div className="mt-1 text-lg text-white">9358730877</div>
          </a>
          <a href="https://wa.me/918003991990" className="liquid-glass rounded-2xl p-6 hover:-translate-y-0.5 transition-transform">
            <MessageCircle className="h-5 w-5 text-white/70" />
            <div className="mt-4 text-xs uppercase tracking-widest text-white/40">WhatsApp</div>
            <div className="mt-1 text-lg text-white">8003991990</div>
          </a>
          <a href="mailto:v.t.d.t.1400@gmail.com" className="liquid-glass rounded-2xl p-6 hover:-translate-y-0.5 transition-transform">
            <Mail className="h-5 w-5 text-white/70" />
            <div className="mt-4 text-xs uppercase tracking-widest text-white/40">Email</div>
            <div className="mt-1 break-all text-sm text-white">v.t.d.t.1400@gmail.com</div>
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
