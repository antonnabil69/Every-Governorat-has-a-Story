import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import ContactForm from "../components/Contact/ContactForm.jsx";
import ContactHeader from "../components/Contact/ContactHeader.jsx";
import ContactInfo from "../components/Contact/ContactInfo.jsx";

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = t("errYourName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = t("errEmail");
    if (!form.message.trim()) errs.message = t("errMessage");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <ContactHeader />

      <div className="grid gap-8 lg:grid-cols-[380px_1fr] items-start max-w-5xl mx-auto">
        <ContactInfo />
        <ContactForm
          form={form}
          errors={errors}
          sent={sent}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </div>
    </section>
  );
}
