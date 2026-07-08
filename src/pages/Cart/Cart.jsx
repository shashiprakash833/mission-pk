import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Trash2, ArrowRight, ShieldCheck, ShoppingBag, Landmark } from "lucide-react";
import { useCart } from "../../context/CartContext";
import Button from "../../components/Common/Button/Button";
import Modal from "../../components/Common/Modal/Modal";
import "./Cart.css";
export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    clearCart
  } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState("details");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [cardDetails, setCardDetails] = useState("");
  const shippingCost = cartTotal > 300 || cartTotal === 0 ? 0 : 25;
  const taxesCost = Math.round(cartTotal * 0.08);
  const finalTotal = cartTotal + shippingCost + taxesCost;
  const handleStartCheckout = () => {
    setIsCheckoutOpen(true);
    setCheckoutStep("details");
  };
  const handleCompletePayment = (e) => {
    e.preventDefault();
    if (!fullName || !address || !cardDetails) return;
    setCheckoutStep("success");
    setTimeout(() => {
      clearCart();
    }, 500);
  };
  return <div className="page-container cart-page-root">
      <div className="content-wrapper section-padding">
        
        {
    /* Header Title */
  }
        <div className="cart-header-block">
          <span className="cart-header-meta text-mono text-accent-red">[ YOUR_ACQUISITIONS_STREAM ]</span>
          <h1 className="cart-header-title text-display">THE CARGO DECK</h1>
        </div>

        {cartItems.length > 0 ? <div className="cart-main-grid">
            
            {
    /* Left panel - Items list */
  }
            <div className="cart-items-block">
              <h3 className="cart-section-title text-mono">[ RECOGNIZED_ITEMS: {cartItems.length} ]</h3>
              
              <div className="cart-items-list">
                {cartItems.map((item, idx) => <motion.div
    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
    className="cart-item-row glass-effect"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: idx * 0.05 }}
  >
                    {
    /* Item Thumbnail */
  }
                    <div className="cart-item-thumb">
                      <img src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" />
                    </div>

                    {
    /* Item details */
  }
                    <div className="cart-item-specs">
                      <span className="cart-item-col text-mono">{item.product.collection}</span>
                      <h4 className="cart-item-name">
                        <Link to={`/product/${item.product.id}`}>{item.product.name}</Link>
                      </h4>
                      <p className="cart-item-sku text-mono">SKU: {item.product.sku}</p>

                      {
    /* Config specs summaries */
  }
                      <div className="cart-item-specs-badges">
                        <span className="spec-badge-box text-mono">SIZE: {item.selectedSize}</span>
                        <span className="spec-badge-box text-mono">
                          COLOR:{" "}
                          <span
    className="inline-color-dot"
    style={{ backgroundColor: item.selectedColor.hex }}
  />{" "}
                          {item.selectedColor.name}
                        </span>
                      </div>
                    </div>

                    {
    /* Quantity selectors */
  }
                    <div className="cart-item-qty">
                      <div className="detail-quantity-picker" style={{ height: "38px" }}>
                        <button
    onClick={() => updateQuantity(
      item.product.id,
      item.selectedSize,
      item.selectedColor.hex,
      item.quantity - 1
    )}
    className="qty-btn"
    aria-label="Decrease quantity"
  >
                          -
                        </button>
                        <span className="qty-value text-mono-bold">{item.quantity}</span>
                        <button
    onClick={() => updateQuantity(
      item.product.id,
      item.selectedSize,
      item.selectedColor.hex,
      item.quantity + 1
    )}
    className="qty-btn"
    aria-label="Increase quantity"
  >
                          +
                        </button>
                      </div>
                    </div>

                    {
    /* Price total */
  }
                    <div className="cart-item-price-cell">
                      <p className="cart-item-subtotal text-mono-bold">
                        ${item.product.price * item.quantity}.00
                      </p>
                      <p className="cart-item-unit text-mono">@ ${item.product.price}.00</p>
                    </div>

                    {
    /* Trash remove button */
  }
                    <button
    onClick={() => removeFromCart(
      item.product.id,
      item.selectedSize,
      item.selectedColor.hex
    )}
    className="cart-item-remove-btn"
    aria-label="Remove item"
  >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>)}
              </div>
            </div>

            {
    /* Right panel - Summary card */
  }
            <div className="cart-summary-block">
              <div className="summary-card glass-effect">
                <h3 className="summary-card-title text-mono-bold">PAYMENT_LEDGER</h3>

                <div className="summary-ledgers">
                  <div className="ledger-row">
                    <span className="ledger-label text-mono">SECURED_VALUATIONS</span>
                    <span className="ledger-value text-mono-bold">${cartTotal}.00</span>
                  </div>

                  <div className="ledger-row">
                    <span className="ledger-label text-mono">DHL_DISPATCH_FEE</span>
                    <span className="ledger-value text-mono-bold">
                      {shippingCost === 0 ? "FREE" : `$${shippingCost}.00`}
                    </span>
                  </div>

                  <div className="ledger-row">
                    <span className="ledger-label text-mono">ATMOSPHERIC_TAX</span>
                    <span className="ledger-value text-mono-bold">${taxesCost}.00</span>
                  </div>

                  <div className="ledger-divider" />

                  <div className="ledger-row row-total">
                    <span className="ledger-label text-mono-bold text-accent-red">AGGREGATED_TOTAL</span>
                    <span className="ledger-value text-display" style={{ fontSize: "1.5rem" }}>${finalTotal}.00</span>
                  </div>
                </div>

                {
    /* Logistics alerts */
  }
                <div className="summary-logistics text-mono">
                  <span className="text-accent-red">✦ COMPLIANCE PROTOCOL ACTIVE</span>
                  <p style={{ marginTop: "4px", textTransform: "lowercase" }}>free shipping unlocked on sums exceeding $300. secure cryptographic portals proxy all transactions.</p>
                </div>

                <Button onClick={handleStartCheckout} variant="danger" size="lg" fullWidth>
                  SECURE CHECKOUT GATEWAY <ArrowRight size={14} style={{ marginLeft: "6px" }} />
                </Button>
              </div>
            </div>

          </div> : (
    /* Empty state block */
    <div className="cart-empty-state glass-effect text-center">
            <div className="empty-icon-box">
              <ShoppingBag size={48} className="text-accent-red" />
            </div>
            <h2 className="empty-title text-mono-bold">THE CARGO DECK IS EMPTY</h2>
            <p className="empty-desc text-body">
              You have not registered any streetwear silhouettes inside your current cargo payload. Visit our master catalog to add items.
            </p>
            <Link to="/shop">
              <Button variant="danger">DISCOVER SYSTEMS STOCK</Button>
            </Link>
          </div>
  )}

      </div>

      {
    /* REUSABLE SECURE CHECKOUT MODAL */
  }
      <Modal
    isOpen={isCheckoutOpen}
    onClose={() => setIsCheckoutOpen(false)}
    title={checkoutStep === "details" ? "SECURE BLOCKCHAIN GATEWAY" : "TRANSACTION_APPROVED"}
  >
        {checkoutStep === "details" ? <form onSubmit={handleCompletePayment} className="checkout-modal-form">
            <p className="text-mono text-gray-medium" style={{ fontSize: "0.65rem", marginBottom: "16px" }}>
              LOGISTICS PORTAL // SECURING TRANSFER OF SUM: <span className="text-accent-red">${finalTotal}.00</span>
            </p>

            <div className="form-input-group">
              <label className="form-input-label text-mono">FULL_NAME_COORDINATES</label>
              <input
    type="text"
    value={fullName}
    onChange={(e) => setFullName(e.target.value)}
    placeholder="ENTER NAME"
    className="form-input-field"
    required
  />
            </div>

            <div className="form-input-group">
              <label className="form-input-label text-mono">SHIPPING_LOCATION_COORDINATES</label>
              <input
    type="text"
    value={address}
    onChange={(e) => setAddress(e.target.value)}
    placeholder="ENTER FULL ADDRESS"
    className="form-input-field"
    required
  />
            </div>

            <div className="form-input-group" style={{ marginBottom: "24px" }}>
              <label className="form-input-label text-mono">CREDIT_CARD_TRANSFER_ENCRYPTION</label>
              <div className="card-input-wrapper">
                <Landmark size={16} className="card-input-icon" />
                <input
    type="text"
    value={cardDetails}
    onChange={(e) => setCardDetails(e.target.value)}
    placeholder="CARD NUMBER - EXP - CVV"
    className="form-input-field"
    style={{ paddingLeft: "36px", width: "100%" }}
    required
  />
              </div>
            </div>

            <Button type="submit" variant="danger" size="lg" fullWidth>
              AUTHORIZE TRANSACTION SUM OF ${finalTotal}.00
            </Button>
          </form> : (
    /* Checkout Success state */
    <div className="checkout-success-block text-center">
            <ShieldCheck size={54} className="text-accent-red animate-glow" style={{ margin: "0 auto var(--spacing-md)" }} />
            <h3 className="text-mono-bold">ORDER PROCESS COMMITTED</h3>
            <p className="success-desc text-body" style={{ marginTop: "12px" }}>
              Your transfer of <span className="text-accent-red">${finalTotal}.00</span> was approved. Dispatchers are packaging your garments at our Shibuya HQ. Look-out for automated tracking dispatches coming to your registered email soon.
            </p>
            <Button variant="primary" size="md" onClick={() => setIsCheckoutOpen(false)} className="mt-4">
              SECURE TERMINAL
            </Button>
          </div>
  )}
      </Modal>

    </div>;
}
