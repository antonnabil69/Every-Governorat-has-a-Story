import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import FaqFooter from "../components/Faq/FaqFooter.jsx";
import FaqHeader from "../components/Faq/FaqHeader.jsx";
import FaqItem from "../components/Faq/FaqItem.jsx";

export default function Faq() {
  const { t } = useLanguage();
  const faqs = t("faqs");
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <FaqHeader />

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((item, i) => (
          <FaqItem
            key={item.q}
            item={item}
            isOpen={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
          />
        ))}
      </div>

      <FaqFooter />
    </section>
  );
}
