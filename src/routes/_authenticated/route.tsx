import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  component: AuthedShell,
});

function AuthedShell() {
  const [state, setState] = useState<"loading" | "in" | "out">("loading");
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setState(data.user ? "in" : "out"));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setState(s?.user ? "in" : "out"));
    return () => sub.subscription.unsubscribe();
  }, []);
  if (state === "loading") return <div className="min-h-screen bg-black p-10 text-white/60">Loading…</div>;
  if (state === "out") {
    return (
      <div className="min-h-screen bg-black p-10 text-center text-white">
        <h1 className="font-display text-4xl italic">Please sign in</h1>
        <Link to="/auth" className="mt-4 inline-block rounded-full bg-[#E53935] px-6 py-3 text-sm font-semibold">Sign in</Link>
      </div>
    );
  }
  return <Outlet />;
}
