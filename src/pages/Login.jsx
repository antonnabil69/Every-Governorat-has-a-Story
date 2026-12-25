import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import AuthCard from "../components/Auth/AuthCard.jsx";
import LoginForm from "../components/Auth/LoginForm.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = t("errEmail");
    if (form.password.length < 6) errs.password = t("errPasswordShort");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSuccess(true);
    setTimeout(() => navigate("/shop"), 1200);
  };

  return (
    <AuthCard
      eyebrow={t("welcomeBack")}
      title={t("loginTitle")}
      successMessage={success ? t("loginSuccess") : ""}
      footerText={t("noAccount")}
      footerLinkTo="/signup"
      footerLinkText={t("createAccountLink")}
    >
      <LoginForm form={form} errors={errors} onChange={handleChange} onSubmit={handleSubmit} />
    </AuthCard>
  );
}
