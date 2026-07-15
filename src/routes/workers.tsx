import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { Star, MapPin, Phone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useT } from "@/lib/i18n";

const search = z.object({
  q: z.string().optional(),
  district: z.string().optional(),
  city: z.string().optional(),
});

export const Route = createFileRoute("/workers")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Find skilled workers — Sarkar2.0" },
      { name: "description", content: "Browse verified electricians, plumbers, painters and every kind of mistri across Uttar Pradesh." },
    ],
  }),
  component: WorkersPage,
});

function WorkersPage() {
  const { q, district, city } = useSearch({ from: "/workers" });
  const { t } = useT();

  const { data: workers, isLoading } = useQuery({
    queryKey: ["workers", q, district, city],
    queryFn: async () => {
      let query = supabase
        .from("worker_profiles")
        .select("id, full_name, profession, district, city, area, charges, experience_years, rating_avg, rating_count, photo_url")
        .eq("status", "approved");
      if (district) query = query.eq("district", district);
      if (city) query = query.eq("city", city);
      if (q) query = query.or(`profession.ilike.%${q}%,full_name.ilike.%${q}%,city.ilike.%${q}%,district.ilike.%${q}%`);
      const { data } = await query.order("rating_avg", { ascending: false }).limit(60);
      return data ?? [];
    },
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs uppercase tracking-widest text-white/40">{t("Workers directory")}</p>
        <h1 className="mt-2 font-display text-5xl italic tracking-tight md:text-7xl">
          {t("Find your")} <em className="not-italic text-white/50">{t("mistri")}</em>.
        </h1>
        <p className="mt-3 text-sm text-white/60">{t("Only admin-verified profiles. Showing")} {workers?.length ?? 0} {t("results.")}</p>

        {isLoading && <div className="mt-16 text-center text-sm text-white/50">{t("Loading…")}</div>}
        {!isLoading && (!workers || workers.length === 0) && (
          <div className="liquid-glass mt-16 rounded-3xl p-10 text-center">
            <div className="font-display text-3xl italic text-white/80">{t("No workers found yet.")}</div>
            <p className="mt-2 text-sm text-white/50">{t("Be the first to register in your area.")}</p>
            <Link to="/register-worker" className="mt-6 inline-block rounded-full bg-[#E53935] px-6 py-3 text-sm font-semibold text-white">
              {t("Register as worker")}
            </Link>
          </div>
        )}

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(workers ?? []).map((w) => (
            <Link
              key={w.id}
              to="/workers/$id"
              params={{ id: w.id }}
              className="liquid-glass group flex flex-col rounded-3xl p-6 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 overflow-hidden rounded-full bg-white/5">
                  {w.photo_url ? <img src={w.photo_url} alt={w.full_name} className="h-full w-full object-cover" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-base font-medium text-white">{w.full_name}</div>
                  <div className="truncate text-sm text-white/60">{w.profession}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-white/50">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{w.city}, {w.district}</span>
                <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" />{Number(w.rating_avg ?? 0).toFixed(1)} ({w.rating_count ?? 0})</span>
              </div>
              {w.charges && <div className="mt-3 text-sm text-white/80">💰 {w.charges}</div>}
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
