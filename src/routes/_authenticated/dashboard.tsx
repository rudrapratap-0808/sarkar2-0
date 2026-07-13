import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const [user, setUser] = useState<{ id: string; email?: string; name?: string } | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return;
      setUser({ id: u.user.id, email: u.user.email, name: (u.user.user_metadata as { full_name?: string })?.full_name });
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
      setIsAdmin(!!roles?.some((r) => r.role === "admin"));
    })();
  }, []);

  const { data: myWorker } = useQuery({
    queryKey: ["my-worker", user?.id],
    enabled: !!user?.id,
    queryFn: async () => (await supabase.from("worker_profiles").select("*").eq("user_id", user!.id).maybeSingle()).data,
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-xs uppercase tracking-widest text-white/40">Dashboard</p>
        <h1 className="mt-2 font-display text-5xl italic md:text-6xl">
          Hello, <em className="not-italic text-white/60">{user?.name ?? user?.email ?? "friend"}</em>.
        </h1>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="liquid-glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-widest text-white/40">My worker profile</div>
            {myWorker ? (
              <>
                <div className="mt-2 text-xl">{myWorker.profession}</div>
                <div className="text-sm text-white/60">{myWorker.city}, {myWorker.district}</div>
                <div className="mt-3 inline-block rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-widest">
                  Status: {myWorker.status}
                </div>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm text-white/60">You haven't registered as a worker yet.</p>
                <Link to="/register-worker" className="mt-4 inline-block rounded-full bg-[#E53935] px-5 py-2 text-sm font-semibold">Register now</Link>
              </>
            )}
          </div>

          <div className="liquid-glass rounded-3xl p-6">
            <div className="text-xs uppercase tracking-widest text-white/40">Quick actions</div>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <Link to="/workers" className="hover:text-white text-white/70">→ Browse workers</Link>
              <Link to="/store" className="hover:text-white text-white/70">→ Sarkar2.0 Store</Link>
              <Link to="/contact" className="hover:text-white text-white/70">→ Contact support</Link>
              {isAdmin && <Link to="/admin" className="hover:text-white text-white/70">→ Admin dashboard</Link>}
            </div>
          </div>
        </div>

        <div className="liquid-glass mt-4 rounded-3xl p-6 text-sm text-white/60">
          <div className="text-xs uppercase tracking-widest text-white/40">Bookings</div>
          <p className="mt-2">Booking history and active bookings appear here as customers book workers. This section will populate as you use Sarkar2.0.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
