import { useLanguage } from "../../context/LanguageContext.jsx";

export default function CardFields({ form, errors, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4 rounded-2xl border border-sand-dark bg-sand/60 p-4">
      <div>
        <label className="field-label" htmlFor="co-card-number">{t("cardNumber")}</label>
        <input id="co-card-number" className="field-input" name="cardNumber" value={form.cardNumber} onChange={onChange} placeholder={t("cardNumberPlaceholder")} dir="ltr" inputMode="numeric" autoComplete="cc-number" />
        {errors.cardNumber && <span className="field-error">{errors.cardNumber}</span>}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="field-label" htmlFor="co-card-expiry">{t("cardExpiry")}</label>
          <input id="co-card-expiry" className="field-input" name="cardExpiry" value={form.cardExpiry} onChange={onChange} placeholder={t("cardExpiryPlaceholder")} dir="ltr" inputMode="numeric" autoComplete="cc-exp" />
          {errors.cardExpiry && <span className="field-error">{errors.cardExpiry}</span>}
        </div>
        <div>
          <label className="field-label" htmlFor="co-card-cvv">{t("cardCvv")}</label>
          <input id="co-card-cvv" className="field-input" name="cardCvv" value={form.cardCvv} onChange={onChange} placeholder={t("cardCvvPlaceholder")} dir="ltr" inputMode="numeric" autoComplete="cc-csc" />
          {errors.cardCvv && <span className="field-error">{errors.cardCvv}</span>}
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="co-card-name">{t("cardName")}</label>
        <input id="co-card-name" className="field-input" name="cardName" value={form.cardName} onChange={onChange} placeholder={t("cardNamePlaceholder")} autoComplete="cc-name" />
        {errors.cardName && <span className="field-error">{errors.cardName}</span>}
      </div>
      <p className="text-sm text-ink-soft">{t("cardDemoNote")}</p>
    </div>
  );
}
