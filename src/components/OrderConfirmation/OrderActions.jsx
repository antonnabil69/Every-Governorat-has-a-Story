import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function OrderActions() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Link to="/shop" className="btn btn-primary">{t("continueShopping")}</Link>
      <Link to="/" className="btn btn-outline">{t("backHome")}</Link>
    </div>
  );
}
