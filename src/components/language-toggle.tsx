import { Globe } from "lucide-react";
import { useT } from "@/lib/i18n";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useT();
  return (
    <div
      role="group"
      aria-label={t("Language")}
      className={`liquid-glass flex items-center gap-0.5 rounded-full ${compact ? "p-0.5" : "px-1 py-0.5"}`}
    >
      <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-white/70" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
          lang === "en" ? "bg-white text-black" : "text-white/70 hover:text-white"
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        aria-pressed={lang === "hi"}
        lang="hi"
        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
          lang === "hi" ? "bg-white text-black" : "text-white/70 hover:text-white"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
