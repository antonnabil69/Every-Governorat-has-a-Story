import { Link } from "react-router-dom";
import ProductCard from "../shared/ProductCard.jsx";
import Reveal from "../shared/Reveal.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import LandmarkSectionHead from "./LandmarkSectionHead.jsx";
import { WaveDivider } from "./LandmarkWaves.jsx";

export default function LandmarkProducts({ gov, govName, palette, govProducts }) {
  const { t } = useLanguage();

  return (
    <>
      <WaveDivider from={palette.soft} to={palette.deep} height={64} slow reverse />
      <section style={{ background: palette.deep }}>
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-16">
          <LandmarkSectionHead
            num="03"
            eyebrow={t("govShopEyebrow", govName)}
            title={t("landmarkProductsTitle", govName)}
            sub={t("landmarkProductsSub")}
            dark
            accent={palette.accent}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {govProducts.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProductCard product={p} surf />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12 flex flex-wrap justify-center gap-3">
            <Link to={`/governorate/${gov.id}`} className="surf-btn text-white border-2 border-white/50 hover:bg-white/10">
              {t("backToGov", govName)}
              <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </Link>
            <Link to="/shop" className="surf-btn text-white" style={{ background: palette.primary }}>
              {t("browseGeneralShop")}
              <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </Reveal>
        </div>
        <WaveDivider from={palette.deep} to="#f7f1e5" height={56} />
      </section>
    </>
  );
}
