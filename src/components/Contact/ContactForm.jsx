import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ContactForm({ form, errors, sent, onChange, onSubmit }) {
  const { t } = useLanguage();

  return (
    <form className="bg-cream rounded-3xl shadow-card p-7 space-y-4" onSubmit={onSubmit} noValidate>
      {sent && <div className="form-success">{t("messageSent")}</div>}

      <div>
        <label className="field-label" htmlFor="ct-name">{t("yourName")}</label>
        <input id="ct-name" className="field-input" name="name" value={form.name} onChange={onChange} placeholder={t("yourNamePlaceholder")} />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="ct-email">{t("email")}</label>
        <input id="ct-email" className="field-input" type="email" name="email" value={form.email} onChange={onChange} placeholder="name@example.com" dir="ltr" />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div>
        <label className="field-label" htmlFor="ct-subject">{t("subject")}</label>
        <input id="ct-subject" className="field-input" name="subject" value={form.subject} onChange={onChange} placeholder={t("subjectPlaceholder")} />
      </div>

      <div>
        <label className="field-label" htmlFor="ct-message">{t("message")}</label>
        <textarea id="ct-message" className="field-input" name="message" value={form.message} onChange={onChange} placeholder={t("messagePlaceholder")} rows="5" />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-block btn-lg">{t("sendMessage")}</button>
    </form>
  );
}
