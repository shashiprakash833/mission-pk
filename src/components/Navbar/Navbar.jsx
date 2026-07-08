import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ShoppingBag, Heart, Search } from "lucide-react";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";
export default function Navbar() {
  const { cartCount, wishlist } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);
  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "SHOP", path: "/shop" },
    { name: "COLLECTIONS", path: "/collections" },
    { name: "ARCHIVE", path: "/archive" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" }
  ];
  return <>
      <header className={`navbar-header ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container content-wrapper">
          {
    /* Hamburger button (Mobile) */
  }
          <button
    onClick={() => setIsOpen(!isOpen)}
    className="navbar-hamburger show-on-mobile"
    aria-label="Toggle Navigation Menu"
  >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {
    /* Logo */
  }
          <Link to="/" className="navbar-logo">
            <span className="logo-text">STREETWEAR</span>
            <span className="logo-accent">ARCHIVE</span>
          </Link>

          {
    /* Navigation Links (Desktop) */
  }
          <nav className="navbar-nav hide-on-mobile">
            <ul className="navbar-links-list">
              {navLinks.map((link) => {
    const isActive = location.pathname === link.path;
    return <li key={link.path} className="navbar-link-item">
                    <Link
      to={link.path}
      className={`navbar-link ${isActive ? "navbar-link-active" : ""}`}
    >
                      {link.name}
                      {isActive && <motion.span
      layoutId="activeIndicator"
      className="navbar-link-indicator"
    />}
                    </Link>
                  </li>;
  })}
            </ul>
          </nav>

          {
    /* Icon Utility Triggers */
  }
          <div className="navbar-utilities">
            <Link to="/shop?search=true" className="navbar-util-btn hide-on-mobile" aria-label="Search Shop">
              <Search size={20} />
            </Link>
            <Link to="/wishlist" className="navbar-util-btn" aria-label="View Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && <span className="navbar-badge badge-wish">{wishlist.length}</span>}
            </Link>
            <Link to="/cart" className="navbar-util-btn" aria-label="View Shopping Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="navbar-badge badge-cart">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>

      {
    /* Slide-out Navigation (Mobile Drawer) */
  }
      <AnimatePresence>
        {isOpen && <div className="mobile-drawer-root">
            <motion.div
    className="mobile-drawer-backdrop"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={() => setIsOpen(false)}
  />
            <motion.div
    className="mobile-drawer-content"
    initial={{ x: "-100%" }}
    animate={{ x: 0 }}
    exit={{ x: "-100%" }}
    transition={{ type: "spring", damping: 25, stiffness: 220 }}
  >
              <div className="mobile-drawer-header">
                <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
                  <span className="logo-text">STREETWEAR</span>
                  <span className="logo-accent">ARCHIVE</span>
                </Link>
                <button
    onClick={() => setIsOpen(false)}
    className="mobile-drawer-close"
    aria-label="Close menu"
  >
                  <X size={24} />
                </button>
              </div>

              <nav className="mobile-drawer-nav">
                <ul className="mobile-drawer-list">
                  {navLinks.map((link) => {
    const isActive = location.pathname === link.path;
    return <li key={link.path} className="mobile-drawer-item">
                        <Link
      to={link.path}
      className={`mobile-drawer-link ${isActive ? "mobile-link-active" : ""}`}
      onClick={() => setIsOpen(false)}
    >
                          <span className="mobile-link-num text-mono">0{navLinks.indexOf(link) + 1}</span>
                          <span className="mobile-link-text">{link.name}</span>
                        </Link>
                      </li>;
  })}
                </ul>
              </nav>

              <div className="mobile-drawer-footer">
                <p className="text-mono text-accent-red">DROP_ALERT_STATION_ACTIVE</p>
                <p className="mobile-drawer-meta text-mono">2026 EDITION / ALL RIGHTS RESERVE</p>
              </div>
            </motion.div>
          </div>}
      </AnimatePresence>
    </>;
}
