import { useLanguage } from "../../context/LanguageContext.jsx";

export default function SignupForm({ form, errors, onChange, onSubmit }) {
  const { t } = useLanguage();

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label className="field-label" htmlFor="su-name">{t("fullName")}</label>
        <input id="su-name" className="field-input" name="name" value={form.name} onChange={onChange} placeholder={t("fullNamePlaceholder")} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="su-email">{t("email")}</label>
        <input id="su-email" className="field-input" type="email" name="email" value={form.email} onChange={onChange} placeholder="name@example.com" dir="ltr" />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="su-password">{t("password")}</label>
        <input id="su-password" className="field-input" type="password" name="password" value={form.password} onChange={onChange} placeholder={t("passwordHint")} dir="ltr" />
        {errors.password && <span className="field-error">{errors.password}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="su-confirm">{t("confirmPassword")}</label>
        <input id="su-confirm" className="field-input" type="password" name="confirm" value={form.confirm} onChange={onChange} placeholder={t("confirmPasswordPlaceholder")} dir="ltr" />
        {errors.confirm && <span className="field-error">{errors.confirm}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-block btn-lg">{t("signupBtn")}</button>
    </form>
  );
}
