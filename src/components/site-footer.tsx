import { Link } from "@tanstack/react-router";
import { SARKAR_LOGO_URL } from "@/lib/logo";
import { SARKAR_NAME, SARKAR_TAGLINE } from "@/lib/tagline";
import { useT } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="border-t border-white/10 bg-black px-6 pb-12 pt-16 text-white/60">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="col-span-2">
          <div className="flex items-center gap-3">
            <img src={SARKAR_LOGO_URL} alt={SARKAR_NAME} className="h-12 w-12 object-contain" />
            <span className="font-display text-3xl italic text-white">{SARKAR_NAME}</span>
          </div>
          <p className="mt-4 font-display text-lg italic leading-snug text-white/80" lang="hi">
            {SARKAR_TAGLINE}
          </p>
          <p className="mt-4 max-w-md text-sm">
            {t("Every skilled worker across Uttar Pradesh — verified, nearby, one tap away.")}
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-medium uppercase tracking-widest text-white/40">{t("Platform")}</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/workers" className="hover:text-white">{t("Find Workers")}</Link></li>
            <li><Link to="/register-worker" className="hover:text-white">{t("Register as Worker")}</Link></li>
            <li><Link to="/store" className="hover:text-white">{t("Sarkar2.0 Store")}</Link></li>
            <li><Link to="/contact" className="hover:text-white">{t("Contact")}</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-medium uppercase tracking-widest text-white/40">{t("Contact")}</div>
          <ul className="space-y-2 text-sm">
            <li><a href="tel:9358730877" className="hover:text-white">📞 9358730877</a></li>
            <li><a href="https://wa.me/918003991990" className="hover:text-white">💬 8003991990</a></li>
            <li><a href="mailto:v.t.d.t.1400@gmail.com" className="hover:text-white break-all">v.t.d.t.1400@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-xs text-white/40">
        © {new Date().getFullYear()} {SARKAR_NAME}. {t("All rights reserved.")}
      </div>
    </footer>
  );
}
