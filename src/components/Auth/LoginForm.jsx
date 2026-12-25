import { useLanguage } from "../../context/LanguageContext.jsx";

export default function LoginForm({ form, errors, onChange, onSubmit }) {
  const { t } = useLanguage();

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label className="field-label" htmlFor="li-email">{t("email")}</label>
        <input id="li-email" className="field-input" type="email" name="email" value={form.email} onChange={onChange} placeholder="name@example.com" dir="ltr" />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="li-password">{t("password")}</label>
        <input id="li-password" className="field-input" type="password" name="password" value={form.password} onChange={onChange} placeholder="••••••" dir="ltr" />
        {errors.password && <span className="field-error">{errors.password}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-block btn-lg">{t("loginBtn")}</button>
    </form>
  );
}
