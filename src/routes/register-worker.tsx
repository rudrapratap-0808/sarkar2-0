import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useT } from "@/lib/i18n";

export const Route = createFileRoute("/register-worker")({
  head: () => ({ meta: [{ title: "Register as a worker — Sarkar2.0" }] }),
  component: RegisterWorkerPage,
});

function RegisterWorkerPage() {
  const navigate = useNavigate();
  const { t } = useT();
  const [session, setSession] = useState<{ id: string; email?: string } | null>(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setSession({ id: data.user.id, email: data.user.email ?? undefined });
    });
  }, []);

  const { data: categories } = useQuery({
    queryKey: ["categories-all"],
    queryFn: async () => (await supabase.from("worker_categories").select("id,name").order("sort_order")).data ?? [],
  });
  const { data: districts } = useQuery({
    queryKey: ["districts"],
    queryFn: async () => (await supabase.from("up_districts").select("name").order("name")).data ?? [],
  });

  const [form, setForm] = useState({
    full_name: "",
    mobile: "",
    whatsapp: "",
    email: "",
    district: "",
    city: "",
    area: "",
    address: "",
    category_id: "",
    profession: "",
    experience_years: 0,
    charges: "",
    available_time: "",
    upi_id: "",
  });
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!session) {
      toast.error(t("Please sign in first"));
      navigate({ to: "/auth", search: { mode: "signup" } });
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("worker_profiles").insert({
      ...form,
      user_id: session.id,
      email: form.email || session.email || null,
      experience_years: Number(form.experience_years) || 0,
      category_id: form.category_id || null,
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success(t("Application submitted. An admin will review shortly."));
    navigate({ to: "/dashboard" });
  }

  const input = "liquid-glass w-full rounded-xl bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none";

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-xs uppercase tracking-widest text-white/40">{t("Worker registration")}</p>
        <h1 className="mt-2 font-display text-5xl italic md:text-6xl">{t("Join Sarkar2.0.")}</h1>
        <p className="mt-3 max-w-xl text-sm text-white/60">
          {t("Fill this once. Our admin will verify and publish your profile so customers across your district can find you.")}
        </p>

        {!session && (
          <div className="liquid-glass mt-6 rounded-2xl p-4 text-sm text-white/70">
            {t("You need to")} <Link to="/auth" search={{ mode: "signup" }} className="text-white underline">{t("sign in")}</Link> {t("before submitting your worker profile.")}
          </div>
        )}

        <form onSubmit={submit} className="mt-10 grid gap-4 md:grid-cols-2">
          <input required placeholder={t("Full name")} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className={input} />
          <input required placeholder={t("Mobile")} value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className={input} />
          <input placeholder={t("WhatsApp")} value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} className={input} />
          <input type="email" placeholder={t("Email (optional)")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
          <select required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className={input}>
            <option value="" className="bg-black">{t("Select district")}</option>
            {(districts ?? []).map((d) => <option key={d.name} value={d.name} className="bg-black">{d.name}</option>)}
          </select>
          <input required placeholder={t("City / Town")} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={input} />
          <input required placeholder={t("Area / Locality")} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className={input} />
          <input required placeholder={t("Full address")} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={input} />
          <select required value={form.category_id} onChange={(e) => {
            const cat = (categories ?? []).find(c => c.id === e.target.value);
            setForm({ ...form, category_id: e.target.value, profession: cat?.name ?? form.profession });
          }} className={input}>
            <option value="" className="bg-black">{t("Select category")}</option>
            {(categories ?? []).map((c) => <option key={c.id} value={c.id} className="bg-black">{c.name}</option>)}
          </select>
          <input required placeholder={t("Profession title")} value={form.profession} onChange={(e) => setForm({ ...form, profession: e.target.value })} className={input} />
          <input type="number" min={0} placeholder={t("Years of experience")} value={form.experience_years} onChange={(e) => setForm({ ...form, experience_years: Number(e.target.value) })} className={input} />
          <input placeholder={t("Charges (e.g. ₹300/visit)")} value={form.charges} onChange={(e) => setForm({ ...form, charges: e.target.value })} className={input} />
          <input placeholder={t("Available time")} value={form.available_time} onChange={(e) => setForm({ ...form, available_time: e.target.value })} className={input} />
          <input placeholder={t("UPI ID (optional)")} value={form.upi_id} onChange={(e) => setForm({ ...form, upi_id: e.target.value })} className={input} />

          <button disabled={busy || !session} className="col-span-full mt-2 rounded-full bg-[#E53935] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {busy ? t("Submitting…") : t("Submit for verification")}
          </button>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
