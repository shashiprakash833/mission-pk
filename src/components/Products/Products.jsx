import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { products } from "../../data/products";
import Card from "../Common/Card/Card";
import Button from "../Common/Button/Button";
import "./Products.css";
export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Outerwear", "Apparel", "Pants", "Footwear", "Accessories"];
  const filteredProducts = products.filter((prod) => {
    if (prod.isArchived) return false;
    if (activeCategory === "All") return true;
    return prod.category === activeCategory;
  });
  return <section className="products-section section-padding">
      <div className="content-wrapper">
        {
    /* Header Block */
  }
        <div className="products-header-block">
          <span className="products-header-meta text-mono text-accent-red">
            [ CORE_PRODUCT_CATALOG ]
          </span>
          <h2 className="products-header-title text-section-title">
            THE ARCHITECTURAL CORE
          </h2>
          <p className="products-header-subtitle text-subtitle">
            Engineered silhouettes built for long-duration resilience. Designed with extreme shape preservation.
          </p>
        </div>

        {
    /* Filter Navigation */
  }
        <div className="products-filter-row">
          {categories.map((cat) => <button
    key={cat}
    onClick={() => setActiveCategory(cat)}
    className={`products-filter-btn text-mono ${activeCategory === cat ? "filter-active" : ""}`}
  >
              {cat}
            </button>)}
        </div>

        {
    /* Products Grid with AnimatePresence */
  }
        <motion.div layout className="products-grid responsive-product-grid">
          <AnimatePresence mode="popLayout">
            {filteredProducts.slice(0, 8).map((prod) => <motion.div
    layout
    key={prod.id}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.3 }}
  >
                <Card product={prod} />
              </motion.div>)}
          </AnimatePresence>
        </motion.div>

        {
    /* Catalog CTA */
  }
        <div className="products-catalog-footer">
          <Link to="/shop">
            <Button variant="outline" size="lg" className="products-explore-btn">
              VIEW THE ENTIRE CATALOG <ArrowUpRight size={14} style={{ marginLeft: "6px" }} />
            </Button>
          </Link>
        </div>
      </div>
    </section>;
}
