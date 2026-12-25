import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ContactInfo() {
  const { t } = useLanguage();

  return (
    <div className="bg-ink text-sand rounded-3xl shadow-card p-7">
      <h3 className="font-display text-2xl font-bold text-gold-light mb-5">{t("contactInfoTitle")}</h3>
      <ul className="space-y-4 text-sm">
        <li><strong className="text-gold-light block mb-0.5">{t("contactEmail")}:</strong> <span dir="ltr">hello@hekaya-egypt.com</span></li>
        <li><strong className="text-gold-light block mb-0.5">{t("contactPhone")}:</strong> <span dir="ltr">+20 100 000 0000</span></li>
        <li><strong className="text-gold-light block mb-0.5">{t("contactAddress")}:</strong> {t("contactAddressValue")}</li>
        <li><strong className="text-gold-light block mb-0.5">{t("contactHours")}:</strong> {t("contactHoursValue")}</li>
      </ul>
    </div>
  );
}
