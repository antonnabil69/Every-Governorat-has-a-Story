import { useLocation } from "react-router-dom";
import NoOrder from "../components/OrderConfirmation/NoOrder.jsx";
import OrderActions from "../components/OrderConfirmation/OrderActions.jsx";
import OrderHeader from "../components/OrderConfirmation/OrderHeader.jsx";
import OrderItems from "../components/OrderConfirmation/OrderItems.jsx";
import OrderSummary from "../components/OrderConfirmation/OrderSummary.jsx";

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return <NoOrder />;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto bg-cream rounded-3xl shadow-card p-8 text-center">
        <OrderHeader order={order} />
        <OrderItems items={order.items} />
        <OrderSummary order={order} />
        <OrderActions />
      </div>
    </section>
  );
}
