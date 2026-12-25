import { Link } from "react-router-dom";

export default function AuthCard({ eyebrow, title, successMessage, footerText, footerLinkTo, footerLinkText, children }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-md mx-auto bg-cream rounded-3xl shadow-card p-8">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="font-display text-3xl font-bold mb-6">{title}</h1>

        {successMessage && <div className="form-success">{successMessage}</div>}

        {children}

        <p className="text-center text-ink-soft text-sm mt-6">
          {footerText} <Link to={footerLinkTo} className="text-terra font-bold hover:underline">{footerLinkText}</Link>
        </p>
      </div>
    </section>
  );
}
