import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Heart, ShoppingBag, ArrowLeft, Star, ChevronDown, ChevronUp, Shield, Truck } from "lucide-react";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import Button from "../../components/Common/Button/Button";
import "./ProductDetails.css";
export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const product = products.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState("specs");
  const [addedMessage, setAddedMessage] = useState(false);
  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if (product.colors.length > 0) setSelectedColor(product.colors[0]);
    }
  }, [product]);
  if (!product) {
    return <div className="page-container product-not-found">
        <div className="content-wrapper section-padding text-center">
          <p className="text-mono text-accent-red">[ EXCEPTION_DISSOLVE_404 ]</p>
          <h2 className="text-display">SILHOUETTE_NOT_FOUND</h2>
          <p className="not-found-desc text-body">
            The requested product coordinate does not exist in the active database. It may have been permanently archived or sold out.
          </p>
          <Link to="/shop">
            <Button variant="outline">RETURN TO CATALOG</Button>
          </Link>
        </div>
      </div>;
  }
  const activeWish = isInWishlist(product.id);
  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    addToCart(product, selectedSize, selectedColor, quantity);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3e3);
  };
  const toggleAccordion = (section) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };
  return <div className="page-container product-detail-root">
      <div className="content-wrapper section-padding">
        
        {
    /* Back navigation line */
  }
        <div className="detail-back-row">
          <button onClick={() => navigate(-1)} className="detail-back-btn text-mono">
            <ArrowLeft size={14} /> BACK_TO_COORDINATES
          </button>
        </div>

        {
    /* Product core detail grid */
  }
        <div className="detail-main-grid">
          
          {
    /* Left panel - Image Gallery */
  }
          <div className="detail-images-block">
            {
    /* Primary Main active display image */
  }
            <div className="detail-main-img-box scanline-overlay">
              <img
    src={activeImage}
    alt={product.name}
    className="detail-primary-img"
    referrerPolicy="no-referrer"
  />
            </div>

            {
    /* Sub Thumbnails row */
  }
            <div className="detail-thumbs-list">
              <button
    onClick={() => setActiveImage(product.image)}
    className={`detail-thumb-btn ${activeImage === product.image ? "thumb-active" : ""}`}
  >
                <img src={product.image} alt="Primary" referrerPolicy="no-referrer" />
              </button>
              {product.secondaryImage && <button
    onClick={() => setActiveImage(product.secondaryImage)}
    className={`detail-thumb-btn ${activeImage === product.secondaryImage ? "thumb-active" : ""}`}
  >
                  <img src={product.secondaryImage} alt="Secondary" referrerPolicy="no-referrer" />
                </button>}
            </div>
          </div>

          {
    /* Right panel - Core Specifications & Add to cart */
  }
          <div className="detail-info-block">
            
            {
    /* Product Meta */
  }
            <div className="detail-meta-group">
              <span className="detail-col-tag text-mono text-accent-red">{product.collection}</span>
              <h1 className="detail-product-name">{product.name}</h1>
              <p className="detail-sku text-mono">SKU: {product.sku}</p>
            </div>

            {
    /* Ratings and Reviews */
  }
            <div className="detail-rating-row">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => <Star
    key={i}
    size={14}
    fill={i < Math.floor(product.rating) ? "var(--color-red)" : "none"}
    color={i < Math.floor(product.rating) ? "var(--color-red)" : "var(--color-gray-medium)"}
  />)}
              </div>
              <span className="rating-text text-mono">
                {product.rating} // {product.reviewsCount} AUDITED_REVIEWS
              </span>
            </div>

            {
    /* Price mono block */
  }
            <div className="detail-price-box">
              <p className="detail-price text-display">${product.price}.00</p>
            </div>

            {
    /* Description */
  }
            <p className="detail-description text-body-large">{product.description}</p>

            {
    /* Colors picker */
  }
            {product.colors.length > 0 && <div className="detail-control-group">
                <h4 className="detail-control-title text-mono-bold">COLOR // {selectedColor?.name}</h4>
                <div className="detail-colors-picker">
                  {product.colors.map((color) => <button
    key={color.hex}
    onClick={() => setSelectedColor(color)}
    className={`detail-color-bubble ${selectedColor?.hex === color.hex ? "color-active" : ""}`}
    style={{ backgroundColor: color.hex }}
    title={color.name}
    aria-label={`Select color ${color.name}`}
  />)}
                </div>
              </div>}

            {
    /* Sizes selector */
  }
            {product.sizes.length > 0 && <div className="detail-control-group">
                <h4 className="detail-control-title text-mono-bold">SELECT SIZE SCHEMA</h4>
                <div className="detail-sizes-picker">
                  {product.sizes.map((size) => <button
    key={size}
    onClick={() => setSelectedSize(size)}
    className={`detail-size-box text-mono-bold ${selectedSize === size ? "size-active" : ""}`}
  >
                      {size}
                    </button>)}
                </div>
              </div>}

            {
    /* Quantity Selector & Action buttons */
  }
            <div className="detail-actions-box">
              
              <div className="detail-quantity-picker">
                <button
    onClick={() => setQuantity(Math.max(1, quantity - 1))}
    className="qty-btn"
    aria-label="Decrease quantity"
  >
                  -
                </button>
                <span className="qty-value text-mono-bold">{quantity}</span>
                <button
    onClick={() => setQuantity(quantity + 1)}
    className="qty-btn"
    aria-label="Increase quantity"
  >
                  +
                </button>
              </div>

              <div className="detail-buttons-row">
                <Button
    onClick={handleAddToCart}
    variant="danger"
    size="lg"
    className="detail-add-cart-btn"
  >
                  <ShoppingBag size={16} style={{ marginRight: "8px" }} /> ADD_TO_CART_STREAM
                </Button>

                <button
    onClick={() => toggleWishlist(product)}
    className={`detail-wishlist-btn ${activeWish ? "wishlist-active" : ""}`}
    aria-label="Toggle Wishlist"
  >
                  <Heart size={18} fill={activeWish ? "var(--color-red)" : "none"} />
                </button>
              </div>

              {
    /* Added success popup notification */
  }
              {addedMessage && <motion.div
    className="detail-added-alert text-mono"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
  >
                  ADD_STREAM_ACCUMULATED_SUCCESSFULLY.
                </motion.div>}
            </div>

            {
    /* Specifications Details Accordion */
  }
            <div className="detail-accordions-group">
              {
    /* Accordion 1: Fabric Spec */
  }
              <div className="accordion-item">
                <button onClick={() => toggleAccordion("specs")} className="accordion-trigger text-mono-bold">
                  <span>01 // MATERIAL COMPOSITION SPECS</span>
                  {activeAccordion === "specs" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {activeAccordion === "specs" && <div className="accordion-content">
                    <ul className="accordion-details-list">
                      {product.details.map((detail, index) => <li key={index} className="text-body">{detail}</li>)}
                    </ul>
                  </div>}
              </div>

              {
    /* Accordion 2: Care Guide */
  }
              <div className="accordion-item">
                <button onClick={() => toggleAccordion("care")} className="accordion-trigger text-mono-bold">
                  <span>02 // COMPREHENSIVE FIBRE CARE</span>
                  {activeAccordion === "care" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {activeAccordion === "care" && <div className="accordion-content text-body">
                    <p>To preserve structural canvas densities and vintage garment dyes, wash cold inside-out on gentle cycles. Avoid chemical fabric softeners. Air dry flat away from direct sunlight. Dry clean highly recommended for wools or complex tech fabrics.</p>
                  </div>}
              </div>

              {
    /* Accordion 3: Delivery / Returns */
  }
              <div className="accordion-item">
                <button onClick={() => toggleAccordion("shipping")} className="accordion-trigger text-mono-bold">
                  <span>03 // DISPATCH LOGISTICS & RETURNS</span>
                  {activeAccordion === "shipping" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {activeAccordion === "shipping" && <div className="accordion-content text-body">
                    <p>We dispatch coordinates globally via DHL/FedEx courier systems. Standard dispatch takes 2–4 business cycles. Return coordinates must be requested within 14 calendar rotations of shipment arrival. All returned garments must remain unworn with active security tags intact.</p>
                  </div>}
              </div>
            </div>

            {
    /* Technical safety assurances badges */
  }
            <div className="detail-safety-row">
              <div className="safety-badge">
                <Shield size={16} className="text-accent-red" />
                <span className="safety-badge-text text-mono">GENUINE_AUTHENTICITY_VERIFIED</span>
              </div>
              <div className="safety-badge">
                <Truck size={16} className="text-accent-red" />
                <span className="safety-badge-text text-mono">INSURED_GLOBAL_COURIERS</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>;
}
