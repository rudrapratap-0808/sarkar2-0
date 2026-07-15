import { useRouter, useNavigate, useLocation } from "@tanstack/react-router";
import { ArrowLeft, Home } from "lucide-react";
import { useT } from "@/lib/i18n";

export function FloatingNav() {
  const router = useRouter();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useT();

  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.history.back();
    } else {
      navigate({ to: "/" });
    }
  };

  const isHome = location.pathname === "/";

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-4 z-40 flex items-center gap-2 animate-fade-in md:bottom-6 md:left-6"
      aria-label={t("Global navigation")}
    >
      <button
        type="button"
        onClick={goBack}
        aria-label={t("Go back to previous page")}
        className="liquid-glass pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 md:h-12 md:w-12"
      >
        <ArrowLeft className="h-4 w-4 md:h-[18px] md:w-[18px]" />
      </button>
      {!isHome && (
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          aria-label={t("Go to home page")}
          className="liquid-glass pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 md:h-12 md:w-12"
        >
          <Home className="h-4 w-4 md:h-[18px] md:w-[18px]" />
        </button>
      )}
    </div>
  );
}
