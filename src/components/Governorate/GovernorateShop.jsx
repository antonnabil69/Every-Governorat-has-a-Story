import { Link } from "react-router-dom";
import ProductCard from "../shared/ProductCard.jsx";
import Reveal from "../shared/Reveal.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";
import GovSectionHead from "./GovSectionHead.jsx";
import { WaveDivider } from "./GovWaves.jsx";

export default function GovernorateShop({ govName, palette, govProducts }) {
  const { t } = useLanguage();

  return (
    <>
      <WaveDivider from={palette.soft} to={palette.deep} height={64} slow reverse />
      <section id="gov-shop" className="scroll-mt-28" style={{ background: palette.deep }}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-10 sm:py-14 md:py-16">
          <GovSectionHead
            num="03"
            eyebrow={t("govShopEyebrow", govName)}
            title={t("govProductsTitle", govName)}
            sub={t("govProductsSub")}
            dark
            accent={palette.accent}
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4 mt-8 sm:mt-10">
            {govProducts.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <ProductCard product={p} surf />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Link
              to="/shop"
              className="surf-btn text-white border-2 border-white/50 hover:bg-white/10"
            >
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
