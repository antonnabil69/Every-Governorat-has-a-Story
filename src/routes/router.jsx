import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import Home from "../pages/Home.jsx";
import Shop from "../pages/Shop.jsx";
import MapPage from "../pages/Map.jsx";
import Governorate from "../pages/Governorate.jsx";
import Landmark from "../pages/Landmark.jsx";
import Product from "../pages/Product.jsx";
import Cart from "../pages/Cart.jsx";
import OrderConfirmation from "../pages/OrderConfirmation.jsx";
import Login from "../pages/Login.jsx";
import Signup from "../pages/Signup.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import Faq from "../pages/Faq.jsx";
import Hieroglyph from "../pages/Hieroglyph.jsx";
import NotFound from "../pages/NotFound.jsx";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        { index: true, element: <Home /> },
        { path: "shop", element: <Shop /> },
        { path: "map", element: <MapPage /> },
        { path: "governorate/:id", element: <Governorate /> },
        { path: "governorate/:govId/landmark/:landmarkId", element: <Landmark /> },
        { path: "product/:id", element: <Product /> },
        { path: "cart", element: <Cart /> },
        { path: "order-confirmation", element: <OrderConfirmation /> },
        { path: "login", element: <Login /> },
        { path: "signup", element: <Signup /> },
        { path: "about", element: <About /> },
        { path: "contact", element: <Contact /> },
        { path: "faq", element: <Faq /> },
        { path: "hieroglyph", element: <Hieroglyph /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL }
);

export default router;
