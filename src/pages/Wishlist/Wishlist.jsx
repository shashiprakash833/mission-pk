import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";
import Button from "../../components/Common/Button/Button";
import "./Wishlist.css";
export default function Wishlist() {
  const { wishlistItems, toggleWishlist } = useCart();
  return <div className="page-container wishlist-page-root">
      <div className="content-wrapper section-padding">
        
        {
    /* Header Block */
  }
        <div className="wishlist-header-block">
          <span className="wishlist-header-meta text-mono text-accent-red">[ PERSISTENT_DRAFTS_VAULT ]</span>
          <h1 className="wishlist-header-title text-display">MY WISHLIST</h1>
        </div>

        {wishlistItems.length > 0 ? <div className="wishlist-layout-block">
            <h3 className="wishlist-section-title text-mono">[ ENCRYPTED_DRAFTS: {wishlistItems.length} ]</h3>
            
            <div className="wishlist-grid">
              <AnimatePresence mode="popLayout">
                {wishlistItems.map((prod, idx) => <motion.div
    key={prod.id}
    className="wishlist-card glass-effect"
    layout
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.3, delay: idx * 0.05 }}
  >
                    {
    /* Thumbnail box */
  }
                    <div className="wishlist-card-thumb">
                      <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" />
                      <button
    onClick={() => toggleWishlist(prod)}
    className="wishlist-remove-btn"
    aria-label="Remove from wishlist"
  >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {
    /* Details and Actions */
  }
                    <div className="wishlist-card-details">
                      <span className="wishlist-card-col text-mono">{prod.collection}</span>
                      <h4 className="wishlist-card-name">
                        <Link to={`/product/${prod.id}`}>{prod.name}</Link>
                      </h4>
                      <p className="wishlist-card-price text-mono-bold">${prod.price}.00</p>
                      
                      <Link to={`/product/${prod.id}`} className="wishlist-card-action">
                        <Button variant="outline" size="sm" fullWidth>
                          CONFIGURE FIT <ArrowRight size={12} style={{ marginLeft: "4px" }} />
                        </Button>
                      </Link>
                    </div>
                  </motion.div>)}
              </AnimatePresence>
            </div>
          </div> : (
    /* Empty state block */
    <div className="wishlist-empty-state glass-effect text-center">
            <div className="empty-icon-box">
              <Heart size={48} className="text-accent-red" />
            </div>
            <h2 className="empty-title text-mono-bold">THE WISHLIST VAULT IS VACANT</h2>
            <p className="empty-desc text-body">
              You have not catalogued any limited releases inside your drafting chamber. Bookmark items while browsing to secure their coordinates here.
            </p>
            <Link to="/shop">
              <Button variant="danger">AUDIT NEW ARRIVALS</Button>
            </Link>
          </div>
  )}

      </div>
    </div>;
}
