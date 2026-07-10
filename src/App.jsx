import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";

import men_banner from "./assets/banner.jpg";
import women_banner from "./assets/women_banner.avif";
import kids_banner from "./assets/kids_banner.jpg";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Shop />} />

            <Route
              path="/mens"
              element={
                <ShopCategory
                  banner={men_banner}
                  category="men"
                />
              }
            />

            <Route
              path="/womens"
              element={
                <ShopCategory
                  banner={women_banner}
                  category="women"
                />
              }
            />

            <Route
              path="/kids"
              element={
                <ShopCategory
                  banner={kids_banner}
                  category="kid"
                />
              }
            />

            <Route
              path="/product/:productId"
              element={<Product />}
            />

            <Route path="/cart" element={<Cart />} />

            <Route
              path="/login"
              element={<LoginSignup />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;