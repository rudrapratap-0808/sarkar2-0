import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Phone, MessageCircle, MapPin, Star, ArrowLeft, Flag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/workers/$id")({
  component: WorkerDetail,
});

function WorkerDetail() {
  const { id } = Route.useParams();
  const [reportOpen, setReportOpen] = useState(false);
  const { t } = useT();

  const { data: w, isLoading } = useQuery({
    queryKey: ["worker", id],
    queryFn: async () => {
      const { data } = await supabase.from("worker_profiles").select("*").eq("id", id).eq("status", "approved").maybeSingle();
      return data;
    },
  });

  if (isLoading) return <div className="min-h-screen bg-black p-10 text-white/60">{t("Loading…")}</div>;
  if (!w) {
    return (
      <div className="min-h-screen bg-black text-white">
        <SiteHeader />
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-4xl italic">{t("Worker not available")}</h1>
          <Link to="/workers" className="mt-4 inline-block text-sm text-white/60 hover:text-white">{t("← Back to workers")}</Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-6 py-16">
        <Link to="/workers" className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> {t("Back")}
        </Link>
        <div className="liquid-glass mt-6 rounded-3xl p-8">
          <div className="flex flex-col items-start gap-6 md:flex-row">
            <div className="h-28 w-28 overflow-hidden rounded-2xl bg-white/5">
              {w.photo_url && <img src={w.photo_url} alt={w.full_name} className="h-full w-full object-cover" />}
            </div>
            <div className="flex-1">
              <h1 className="font-display text-4xl italic">{w.full_name}</h1>
              <p className="text-white/70">{w.profession}</p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/60">
                <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{w.area}, {w.city}, {w.district}</span>
                <span className="inline-flex items-center gap-1"><Star className="h-4 w-4" />{Number(w.rating_avg ?? 0).toFixed(1)} ({w.rating_count ?? 0} {t("reviews")})</span>
                <span>{w.experience_years ?? 0} {t("yrs experience")}</span>
              </div>
              {w.charges && <p className="mt-3 text-sm text-white">💰 {w.charges}</p>}
              {w.available_time && <p className="mt-1 text-xs text-white/50">{t("Available:")} {w.available_time}</p>}
            </div>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <a href={`tel:${w.mobile}`} className="liquid-glass flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-white">
              <Phone className="h-4 w-4" /> {t("Call")}
            </a>
            {w.whatsapp && (
              <a href={`https://wa.me/${w.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noreferrer" className="liquid-glass flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-white">
                <MessageCircle className="h-4 w-4" /> {t("WhatsApp")}
              </a>
            )}
            <button onClick={() => setReportOpen(true)} className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-medium text-white/70 hover:text-white">
              <Flag className="h-4 w-4" /> {t("Report")}
            </button>
          </div>

          {w.address && (
            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-white/40">{t("Address")}</div>
              <p className="mt-2 text-sm text-white/70">{w.address}</p>
            </div>
          )}
        </div>
      </main>
      {reportOpen && <ReportDialog workerId={w.id} onClose={() => setReportOpen(false)} />}
      <SiteFooter />
    </div>
  );
}

function ReportDialog({ workerId, onClose }: { workerId: string; onClose: () => void }) {
  const { t } = useT();
  const reasons = ["Fake Profile","Wrong Contact Number","Fraud","Poor Service","Misbehavior","Spam","Other"] as const;
  const [reason, setReason] = useState<string>("Fake Profile");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit() {
    setBusy(true);
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) { toast.error(t("Please sign in to report")); setBusy(false); return; }
    const { error } = await supabase.from("worker_reports").insert({
      worker_id: workerId,
      reporter_id: userData.user.id,
      reason,
      details,
    });
    setBusy(false);
    if (error) toast.error(error.message);
    else { toast.success(t("Report submitted")); onClose(); }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
      <div className="liquid-glass w-full max-w-md rounded-3xl p-6">
        <h3 className="font-display text-2xl italic text-white">{t("Report this worker")}</h3>
        <select value={reason} onChange={(e) => setReason(e.target.value)} className="mt-4 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none">
          {reasons.map(r => <option key={r} value={r} className="bg-black">{t(r)}</option>)}
        </select>
        <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={4} placeholder={t("Details (optional)")} className="mt-3 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/40" />
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-full px-4 py-2 text-sm text-white/60">{t("Cancel")}</button>
          <button disabled={busy} onClick={submit} className="rounded-full bg-[#E53935] px-5 py-2 text-sm font-semibold text-white">
            {busy ? t("Submitting…") : t("Submit")}
          </button>
        </div>
      </div>
    </div>
  );
}
