import { useEffect, useRef, useState } from "react";
import { useCart } from "react-use-cart";
import { useLanguage } from "../context/LanguageContext.jsx";

/* Small confirmation toast shown whenever a product is added to the cart.
   It watches the cart item count from react-use-cart, so it works for
   every "Add to Cart" button on the site without extra wiring. */
export default function CartToast() {
  const { totalItems } = useCart();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const previousCount = useRef(totalItems);

  useEffect(() => {
    const increased = totalItems > previousCount.current;
    previousCount.current = totalItems;
    if (!increased) return undefined;

    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, [totalItems]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 inset-x-0 z-[60] flex justify-center px-4 pointer-events-none"
    >
      <p className="flex items-center gap-2 rounded-full bg-ink text-cream px-5 py-3 text-sm sm:text-base font-bold shadow-lift">
        <span
          aria-hidden="true"
          className="grid place-items-center w-6 h-6 rounded-full bg-gold text-ink text-sm leading-none"
        >
          ✓
        </span>
        {t("productAdded")}
      </p>
    </div>
  );
}
