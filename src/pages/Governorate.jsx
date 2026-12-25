import { Navigate, useParams } from "react-router-dom";
import { govAliases } from "../data.js";
import { getGovernorate, productsByGovernorate } from "../helpers.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { surfPalette, themeVars } from "../lib/surfPalette.js";
import GovernorateHero from "../components/Governorate/GovernorateHero.jsx";
import GovernorateMarquee from "../components/Governorate/GovernorateMarquee.jsx";
import GovernorateStory from "../components/Governorate/GovernorateStory.jsx";
import LandmarksGrid from "../components/Governorate/LandmarksGrid.jsx";
import GovernorateShop from "../components/Governorate/GovernorateShop.jsx";
import GovNotFound from "../components/Governorate/GovNotFound.jsx";

export default function Governorate() {
  const { id } = useParams();
  const { pick } = useLanguage();
  const gov = getGovernorate(id);

  const alias = govAliases.find((item) => item.alias === id);
  if (alias) return <Navigate to={`/governorate/${alias.governorateId}`} replace />;

  if (!gov) return <GovNotFound />;

  const govProducts = productsByGovernorate(gov.id);
  const govName = pick(gov, "name");
  const palette = surfPalette(gov);
  const vars = themeVars(palette);

  return (
    <div className="gov-themed" style={vars}>
      <GovernorateHero gov={gov} govName={govName} palette={palette} productCount={govProducts.length} />
      <GovernorateMarquee gov={gov} govName={govName} palette={palette} />
      <GovernorateStory gov={gov} govName={govName} palette={palette} />
      <LandmarksGrid gov={gov} govName={govName} palette={palette} />
      <GovernorateShop govName={govName} palette={palette} govProducts={govProducts} />
    </div>
  );
}
