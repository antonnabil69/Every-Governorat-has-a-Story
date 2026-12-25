import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import AuthCard from "../components/Auth/AuthCard.jsx";
import SignupForm from "../components/Auth/SignupForm.jsx";

export default function Signup() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 3) errs.name = t("errNameShort");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = t("errEmail");
    if (form.password.length < 6) errs.password = t("errPasswordShort");
    if (form.confirm !== form.password) errs.confirm = t("errPasswordMismatch");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSuccess(true);
    setTimeout(() => navigate("/login"), 1400);
  };

  return (
    <AuthCard
      eyebrow={t("joinUs")}
      title={t("signupTitle")}
      successMessage={success ? t("signupSuccess") : ""}
      footerText={t("haveAccount")}
      footerLinkTo="/login"
      footerLinkText={t("loginLink")}
    >
      <SignupForm form={form} errors={errors} onChange={handleChange} onSubmit={handleSubmit} />
    </AuthCard>
  );
}
