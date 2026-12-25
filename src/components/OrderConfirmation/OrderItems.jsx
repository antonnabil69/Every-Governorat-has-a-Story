import { useLanguage } from "../../context/LanguageContext.jsx";
import { getProduct } from "../../helpers.js";

export default function OrderItems({ items }) {
  const { pick, formatPrice } = useLanguage();

  const itemName = (item) => {
    const p = getProduct(item.id);
    return p ? pick(p, "name") : item.name;
  };

  return (
    <div className="text-start space-y-3 mb-6">
      {items.map((item) => {

        const quantity = item.quantity ?? item.qty ?? 1;
        const price = Number(item.price) || 0;
        const lineTotal = item.itemTotal ?? price * quantity;
        return (
          <div key={item.id} className="flex items-center gap-3 bg-sand rounded-xl p-3">
            <img src={item.image} alt={itemName(item)} className="w-12 h-12 rounded-lg object-cover" />
            <span className="flex-1 font-semibold text-sm">{itemName(item)} × {quantity}</span>
            <span className="font-bold text-terra">{formatPrice(lineTotal)}</span>
          </div>
        );
      })}
    </div>
  );
}
