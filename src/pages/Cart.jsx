import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "react-use-cart";
import { useLanguage } from "../context/LanguageContext.jsx";
import CartHeader from "../components/Cart/CartHeader.jsx";
import CartItem from "../components/Cart/CartItem.jsx";
import CartSummary from "../components/Cart/CartSummary.jsx";
import CheckoutForm from "../components/Cart/CheckoutForm.jsx";
import EmptyCart from "../components/Cart/EmptyCart.jsx";

const FREE_SHIPPING_THRESHOLD = 1500;
const SHIPPING_FEE = 60;

export default function Cart() {
  const { isEmpty, items, updateItemQuantity, removeItem, cartTotal: subtotal, emptyCart } = useCart();
  const { t, isAr } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "cash", cardNumber: "", cardExpiry: "", cardCvv: "", cardName: "" });
  const [errors, setErrors] = useState({});

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    if (name === "cardNumber") {
      value = value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
    }
    if (name === "cardExpiry") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
    }
    if (name === "cardCvv") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = t("errName");
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) errs.phone = t("errPhone");
    if (!form.address.trim()) errs.address = t("errAddress");
    if (form.payment === "card") {
      if (form.cardNumber.replace(/\s/g, "").length !== 16) errs.cardNumber = t("errCardNumber");
      const expiry = form.cardExpiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
      const now = new Date();
      const expiryDate = expiry ? new Date(2000 + Number(expiry[2]), Number(expiry[1]), 0) : null;
      if (!expiry || expiryDate < now) errs.cardExpiry = t("errCardExpiry");
      if (!/^\d{3}$/.test(form.cardCvv)) errs.cardCvv = t("errCardCvv");
      if (!form.cardName.trim()) errs.cardName = t("errCardName");
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const order = {
      number: `EG-${Math.floor(100000 + Math.random() * 900000)}`,
      items,
      subtotal,
      shipping,
      total,

      customer: {
        name: form.name,
        phone: form.phone,
        address: form.address,
        payment: form.payment,
        cardLast4: form.payment === "card" ? form.cardNumber.replace(/\s/g, "").slice(-4) : "",
      },
      date: new Date().toLocaleDateString(isAr ? "ar-EG" : "en-GB"),
    };
    emptyCart();
    navigate("/order-confirmation", { state: { order } });
  };

  if (isEmpty) {
    return <EmptyCart />;
  }

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-12">
      <CartHeader />

      <div className="grid gap-8 lg:grid-cols-[1fr_420px] items-start">
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateItemQuantity}
              onRemove={removeItem}
            />
          ))}

          <CartSummary
            subtotal={subtotal}
            shipping={shipping}
            total={total}
            freeShippingThreshold={FREE_SHIPPING_THRESHOLD}
          />
        </div>

        <CheckoutForm
          form={form}
          errors={errors}
          total={total}
          onChange={handleChange}
          onSubmit={handleCheckout}
        />
      </div>
    </section>
  );
}
