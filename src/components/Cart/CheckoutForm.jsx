import { useLanguage } from "../../context/LanguageContext.jsx";
import CardFields from "./CardFields.jsx";

export default function CheckoutForm({ form, errors, total, onChange, onSubmit }) {
  const { t, formatPrice } = useLanguage();

  return (
    <form className="bg-cream rounded-2xl shadow-card p-4 sm:p-6 space-y-4" onSubmit={onSubmit} noValidate>
      <h3 className="font-display text-2xl font-bold">{t("checkoutTitle")}</h3>

      <div>
        <label className="field-label" htmlFor="co-name">{t("fullName")}</label>
        <input id="co-name" className="field-input" name="name" value={form.name} onChange={onChange} placeholder={t("fullNamePlaceholder")} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="co-phone">{t("phone")}</label>
        <input id="co-phone" className="field-input" name="phone" value={form.phone} onChange={onChange} placeholder="01xxxxxxxxx" dir="ltr" />
        {errors.phone && <span className="field-error">{errors.phone}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="co-address">{t("address")}</label>
        <textarea id="co-address" className="field-input" name="address" value={form.address} onChange={onChange} placeholder={t("addressPlaceholder")} rows="3" />
        {errors.address && <span className="field-error">{errors.address}</span>}
      </div>

      <fieldset>
        <legend className="field-label">{t("paymentMethod")}</legend>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer font-semibold">
            <input type="radio" name="payment" value="cash" checked={form.payment === "cash"} onChange={onChange} className="accent-[#b5651d]" />
            {t("payCash")}
          </label>
          <label className="flex items-center gap-2 cursor-pointer font-semibold">
            <input type="radio" name="payment" value="card" checked={form.payment === "card"} onChange={onChange} className="accent-[#b5651d]" />
            {t("payCard")}
          </label>
        </div>
      </fieldset>

      {form.payment === "card" && (
        <CardFields form={form} errors={errors} onChange={onChange} />
      )}

      <button type="submit" className="btn btn-primary btn-block btn-lg">
        {t("confirmOrder", formatPrice(total))}
      </button>
    </form>
  );
}
