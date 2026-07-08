import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import ProductDetails from "./pages/Product/ProductDetails";
import CollectionsPage from "./pages/Collections/CollectionsPage";
import Archive from "./pages/Archive/Archive";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Cart from "./pages/Cart/Cart";
import Wishlist from "./pages/Wishlist/Wishlist";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
export default function App() {
  return <CartProvider>
      <Router>
        <ScrollToTop />
        
        {
    /* Main Application Shell Layout */
  }
        <div className="app-shell" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          
          {
    /* Universal Header Navbar */
  }
          <Navbar />

          {
    /* Active View Port */
  }
          <main className="app-main-content" style={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
            </Routes>
          </main>

          {
    /* Universal Footnote Segment */
  }
          <Footer />
          
        </div>
      </Router>
    </CartProvider>;
}
