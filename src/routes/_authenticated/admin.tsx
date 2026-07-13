import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminPage,
});

function AdminPage() {
  const [checked, setChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const qc = useQueryClient();

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) { setChecked(true); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
      setIsAdmin(!!roles?.some((r) => r.role === "admin"));
      setChecked(true);
    })();
  }, []);

  const { data: pending } = useQuery({
    queryKey: ["admin-pending"],
    enabled: isAdmin,
    queryFn: async () => (await supabase.from("worker_profiles").select("*").order("created_at", { ascending: false })).data ?? [],
  });

  async function setStatus(id: string, status: "approved" | "rejected" | "suspended") {
    const { error } = await supabase.from("worker_profiles").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Worker ${status}`);
    qc.invalidateQueries({ queryKey: ["admin-pending"] });
  }

  if (!checked) return <div className="min-h-screen bg-black p-10 text-white/60">Checking access…</div>;

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-black text-white">
        <SiteHeader />
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="font-display text-4xl italic">Admin access required</h1>
          <p className="mt-3 text-sm text-white/60">
            Ask a database admin to add your account to <code className="rounded bg-white/10 px-1">public.user_roles</code> with role <code className="rounded bg-white/10 px-1">admin</code>.
          </p>
        </div>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs uppercase tracking-widest text-white/40">Admin</p>
        <h1 className="mt-2 font-display text-5xl italic md:text-6xl">Worker approvals.</h1>

        <div className="mt-10 grid gap-3">
          {(pending ?? []).map((w) => (
            <div key={w.id} className="liquid-glass flex flex-col gap-4 rounded-2xl p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-lg text-white">{w.full_name}</div>
                <div className="text-sm text-white/60">{w.profession} · {w.city}, {w.district}</div>
                <div className="text-xs text-white/40">📞 {w.mobile}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs uppercase tracking-widest ${
                  w.status === "approved" ? "bg-green-500/20 text-green-300" :
                  w.status === "rejected" ? "bg-red-500/20 text-red-300" :
                  w.status === "suspended" ? "bg-yellow-500/20 text-yellow-300" :
                  "bg-white/10 text-white/70"
                }`}>{w.status}</span>
                <button onClick={() => setStatus(w.id, "approved")} className="rounded-full bg-green-600 px-4 py-1.5 text-xs font-semibold text-white">Approve</button>
                <button onClick={() => setStatus(w.id, "rejected")} className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">Reject</button>
                <button onClick={() => setStatus(w.id, "suspended")} className="rounded-full bg-yellow-600/70 px-4 py-1.5 text-xs font-semibold text-white">Suspend</button>
              </div>
            </div>
          ))}
          {(!pending || pending.length === 0) && (
            <div className="text-sm text-white/50">No worker applications yet.</div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
