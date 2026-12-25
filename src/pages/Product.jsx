import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getGovernorate, getProduct } from "../helpers.js";
import { useCart } from "react-use-cart";
import { useLanguage } from "../context/LanguageContext.jsx";
import ProductActions from "../components/Product/ProductActions.jsx";
import ProductBreadcrumb from "../components/Product/ProductBreadcrumb.jsx";
import ProductImage from "../components/Product/ProductImage.jsx";
import ProductInfo from "../components/Product/ProductInfo.jsx";
import ProductNotFound from "../components/Product/ProductNotFound.jsx";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { pick } = useLanguage();
  const [qty, setQtyLocal] = useState(1);
  const [added, setAdded] = useState(false);

  const product = getProduct(id);

  if (!product) {
    return <ProductNotFound />;
  }

  const gov = getGovernorate(product.governorateId);
  const govName = pick(gov, "name");

  const handleAdd = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image }, qty);
    navigate("/cart");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-6 sm:py-10">
      <ProductBreadcrumb product={product} gov={gov} govName={govName} />

      <div className="grid gap-6 sm:gap-10 lg:grid-cols-2 items-start">
        <ProductImage product={product} />

        <div>
          <ProductInfo product={product} govName={govName} />
          <ProductActions
            gov={gov}
            govName={govName}
            qty={qty}
            added={added}
            onDecrease={() => setQtyLocal((q) => Math.max(1, q - 1))}
            onIncrease={() => setQtyLocal((q) => q + 1)}
            onAdd={handleAdd}
            onBuyNow={handleBuyNow}
          />
        </div>
      </div>
    </section>
  );
}
