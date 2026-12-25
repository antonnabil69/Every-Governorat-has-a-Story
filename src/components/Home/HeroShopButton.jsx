import { Link } from "react-router-dom";

export default function HeroShopButton({ to, title }) {
  return (
    <Link to={to} className="hero-btn hero-cta-shop will-change-transform">
      <span className="hero-shine" aria-hidden="true" />
      <span className="hero-cta-shop-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7.5 5.2 3.8A1 1 0 0 1 6.2 3h11.6a1 1 0 0 1 1 .8L20 7.5" />
          <path d="M3.5 7.5h17v1.6a3.4 3.4 0 0 1-6.8 0 3.4 3.4 0 0 1-6.8 0 3.4 3.4 0 0 1-3.4-1.6Z" />
          <path d="M5.5 12.2V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7.8" />
          <path d="M9.5 21v-5.5h5V21" />
        </svg>
      </span>
      <span className="hero-cta-shop-text font-display">{title}</span>
    </Link>
  );
}
