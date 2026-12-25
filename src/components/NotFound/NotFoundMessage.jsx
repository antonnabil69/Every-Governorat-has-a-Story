import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function NotFoundMessage() {
  const { t } = useLanguage();

  return (
    <div className="text-center">
      <span className="font-display text-[120px] leading-none font-bold text-gold/60 block">404</span>
      <h1 className="font-display text-4xl font-bold mb-3">{t("notFoundTitle")}</h1>
      <p className="text-ink-soft max-w-md mx-auto mb-8">{t("notFoundSub")}</p>
      <Link to="/" className="btn btn-primary btn-lg">{t("backHome")}</Link>
    </div>
  );
}
