import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { getGovernorate } from "../../helpers.js";

export default function HieroglyphVisitLink() {
  const { t, pick } = useLanguage();
  const giza = getGovernorate("giza");

  return (
    <>
      <div className="ornament-divider mt-10" aria-hidden="true">
        <span className="font-hiero text-xl">{"\u{13080}"}</span>
      </div>

      <div className="text-center">
        <Link to="/governorate/giza" className="btn btn-outline">
          {t("visitGov", pick(giza, "name"))}
        </Link>
      </div>
    </>
  );
}
