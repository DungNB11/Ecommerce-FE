import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShopCategory } from "@/pages/ShopCategory";
import { Shop } from "@/pages/Shop";
import { Cart } from "@/pages/Cart";
import { ProductPage } from "@/pages/ProductPage";
import { LoginSignUp } from "@/pages/LoginSignUp";
import Navbar from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import banner_men from "@/assets/Frontend_Assets/banner_mens.png";
import banner_women from "@/assets/Frontend_Assets/banner_women.png";
import banner_kids from "@/assets/Frontend_Assets/banner_kids.png";
import { ScrollToTop } from "@/components/common/ScrollToTop";

export const AppRoute = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route
          path="/men"
          element={<ShopCategory banner={banner_men} category="men" />}
        />
        <Route
          path="/women"
          element={<ShopCategory banner={banner_women} category="women" />}
        />
        <Route
          path="/kid"
          element={<ShopCategory banner={banner_kids} category="kid" />}
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignUp />} />
        <Route path="/product" element={<ProductPage />}>
          <Route path=":id" element={<ProductPage />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};
