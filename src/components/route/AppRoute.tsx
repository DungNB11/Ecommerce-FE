import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShopCategory } from "@/pages/ShopCategory";
import { Shop } from "@/pages/Shop";
import { Cart } from "@/pages/Cart";
import { Product } from "@/pages/Product";
import { LoginSignUp } from "@/pages/LoginSignUp";
import Navbar from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";

export const AppRoute = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/mens" element={<ShopCategory category="men" />} />
        <Route path="/womens" element={<ShopCategory category="women" />} />
        <Route path="/kids" element={<ShopCategory category="kid" />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignUp />} />
        <Route path="/product" element={<Product />}>
          <Route path=":id" element={<Product />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};
