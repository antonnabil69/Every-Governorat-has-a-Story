import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { getProduct } from "../../helpers.js";

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const { t, pick, formatPrice } = useLanguage();

  const product = getProduct(item.productId ?? item.id);

  const quantity = item.quantity ?? item.qty ?? 1;
  const price = Number(item.price) || 0;
  const lineTotal = item.itemTotal ?? price * quantity;
  const name = product ? pick(product, "name") : item.name;

  return (
    <div className="bg-cream rounded-2xl shadow-card p-3 sm:p-4 flex flex-wrap items-center gap-3 sm:gap-4">
      <img src={item.image} alt={name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover" />
      <div className="flex-1 min-w-[120px]">
        <Link to={`/product/${item.productId ?? item.id}`} className="font-bold hover:text-terra transition block">{name}</Link>
        <span className="text-ink-soft text-sm">{formatPrice(price)}</span>
        {item.note && (
          <span className="block text-terra text-sm font-semibold mt-0.5">{t("cartNoteName", item.note)}</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, quantity - 1)} aria-label={t("decrease")}>−</button>
        <span className="min-w-8 text-center font-bold">{quantity}</span>
        <button className="qty-btn" onClick={() => onUpdateQuantity(item.id, quantity + 1)} aria-label={t("increase")}>+</button>
      </div>
      <span className="font-bold text-terra sm:min-w-24 text-end">{formatPrice(lineTotal)}</span>
      <button className="text-red-700 hover:bg-red-50 rounded-full w-10 h-10 flex items-center justify-center transition cursor-pointer" onClick={() => onRemove(item.id)} aria-label={t("remove")}>✕</button>
    </div>
  );
}
