import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { useLanguage } from "./context/LanguageContext.jsx";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./lib/gsap.js";
import Header from "./components/shared/Header.jsx";
import CartToast from "./components/shared/CartToast.jsx";
import Footer from "./components/shared/Footer.jsx";
import FloatingRobot from "./components/shared/FloatingRobot.jsx";


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const { isAr } = useLanguage();
  const isHome = pathname === "/";
  const isMap = pathname === "/map";
  const showFooterAndRobot = !isHome && !isMap;
  const mainRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !mainRef.current) return undefined;
    const tween = gsap.fromTo(
      mainRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform" }
    );
    return () => tween.kill();
  }, [pathname]);

  useEffect(() => {
    const titles = isAr
      ? { "/": "من كل محافظة حكاية", "/shop": "المتجر | من كل محافظة حكاية", "/map": "استكشف | من كل محافظة حكاية", "/about": "من نحن | من كل محافظة حكاية", "/cart": "السلة | من كل محافظة حكاية", "/contact": "تواصل معنا | من كل محافظة حكاية" }
      : { "/": "Every Governorate Has a Story", "/shop": "Shop | Every Governorate Has a Story", "/map": "Explore | Every Governorate Has a Story", "/about": "About | Every Governorate Has a Story", "/cart": "Cart | Every Governorate Has a Story", "/contact": "Contact | Every Governorate Has a Story" };
    document.title = titles[pathname] || (isAr ? "من كل محافظة حكاية" : "Every Governorate Has a Story");
  }, [pathname, isAr]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />

      <Header variant={isHome ? "glass" : undefined} />
      <main key={pathname} ref={mainRef} className="flex-1">
        <Outlet />
      </main>
      {showFooterAndRobot && <Footer />}

      {showFooterAndRobot && <FloatingRobot />}

      <CartToast />
    </div>
  );
}

