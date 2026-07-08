import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { useCart } from "../../../context/CartContext";
import "./Card.css";
export default function Card({ product }) {
  const { toggleWishlist, isInWishlist, addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const activeWish = isInWishlist(product.id);
  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0] || "M";
    const defaultColor = product.colors[0] || { name: "Default", hex: "#000000" };
    addToCart(product, defaultSize, defaultColor, 1);
  };
  return <motion.div
    className="card-premium"
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
  >
      <div className="card-premium-link">
        {
    /* Image Container */
  }
        <div className="card-premium-image-wrapper">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
    src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
    alt={product.name}
    className={`card-premium-img ${isHovered ? "img-hovered" : ""}`}
    referrerPolicy="no-referrer"
    loading="lazy"
  />
          </Link>

          {
    /* Badges */
  }
          <div className="card-premium-badges">
            {product.isNewDrop && <span className="badge-new">NEW DROP</span>}
            {product.isArchived && <span className="badge-collection">ARCHIVE</span>}
          </div>

          {
    /* Quick Actions Hover Overlay */
  }
          <div className="card-premium-overlay">
            <button
    onClick={handleQuickAdd}
    className="card-overlay-btn"
    title="Quick Add"
    aria-label="Quick Add"
  >
              <ShoppingBag size={18} />
            </button>
            <Link
    to={`/product/${product.id}`}
    className="card-overlay-btn"
    title="View Details"
    aria-label="View Details"
  >
              <Eye size={18} />
            </Link>
          </div>

          {
    /* Wishlist Button */
  }
          <button
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(product);
    }}
    className={`card-wishlist-btn ${activeWish ? "wishlist-active" : ""}`}
    aria-label="Toggle Wishlist"
  >
            <Heart size={16} fill={activeWish ? "var(--color-red)" : "none"} />
          </button>
        </div>

        {
    /* Info Area */
  }
        <Link to={`/product/${product.id}`} className="card-premium-info">
          <p className="card-premium-collection">{product.collection}</p>
          <h3 className="card-premium-title">{product.name}</h3>
          <p className="card-premium-price">${product.price}.00</p>
        </Link>
      </div>
    </motion.div>;
}
