import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function FaqFooter() {
  const { t } = useLanguage();

  return (
    <div className="text-center mt-10">
      <p className="text-ink-soft mb-3">{t("faqNotFound")}</p>
      <Link to="/contact" className="btn btn-primary">{t("contactUsBtn")}</Link>
    </div>
  );
}
