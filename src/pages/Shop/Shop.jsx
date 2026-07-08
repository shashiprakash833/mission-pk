import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, RefreshCw } from "lucide-react";
import { products } from "../../data/products";
import Card from "../../components/Common/Card/Card";
import "./Shop.css";
export default function Shop() {
  const [searchParams] = useSearchParams();
  const searchTriggered = searchParams.get("search") === "true";
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCollection, setActiveCollection] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  useEffect(() => {
    if (searchTriggered) {
      setShowFilters(true);
      const searchInput = document.getElementById("catalog-search-input");
      if (searchInput) searchInput.focus();
    }
  }, [searchTriggered]);
  const categories = ["All", "Outerwear", "Apparel", "Pants", "Footwear", "Accessories"];
  const collections = ["All", "NEO-GENESIS", "CYBER-DISTORTION", "RAW-ELEMENTS"];
  const handleReset = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setActiveCollection("All");
    setSortBy("default");
  };
  const processedProducts = products.filter((prod) => {
    if (prod.isArchived) return false;
    if (activeCategory !== "All" && prod.category !== activeCategory) return false;
    if (activeCollection !== "All" && prod.collection !== activeCollection) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return prod.name.toLowerCase().includes(query) || prod.collection.toLowerCase().includes(query) || prod.category.toLowerCase().includes(query) || prod.sku.toLowerCase().includes(query);
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });
  return <div className="page-container shop-page-root">
      <div className="content-wrapper section-padding">
        
        {
    /* Page title and brief */
  }
        <div className="shop-header-block">
          <span className="shop-header-meta text-mono text-accent-red">[ CATALOG_INDEX ]</span>
          <h1 className="shop-header-title text-display">THE ATELIER STOCK</h1>
          <p className="shop-header-subtitle text-subtitle">
            Browse our entire range of high-performance architectural silhouettes. Filter by capsule, category, or specifications.
          </p>
        </div>

        {
    /* Search and control bar */
  }
        <div className="shop-control-bar glass-effect">
          <div className="shop-search-field">
            <Search size={18} className="shop-search-icon" />
            <input
    id="catalog-search-input"
    type="text"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    placeholder="SEARCH_CATALOG_SPECIFICATIONS..."
    className="shop-search-input"
  />
          </div>

          <div className="shop-control-actions">
            <button
    onClick={() => setShowFilters(!showFilters)}
    className={`shop-control-btn text-mono ${showFilters ? "btn-active" : ""}`}
  >
              <SlidersHorizontal size={16} /> FILTERS
            </button>

            <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className="shop-sort-select text-mono"
  >
              <option value="default">SORT: DEFAULT</option>
              <option value="price-low">PRICE: LOW TO HIGH</option>
              <option value="price-high">PRICE: HIGH TO LOW</option>
              <option value="rating">RATING: HIGHEST</option>
            </select>
          </div>
        </div>

        {
    /* Collapsible filters block */
  }
        <AnimatePresence>
          {showFilters && <motion.div
    className="shop-filters-panel glass-effect"
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    transition={{ duration: 0.3 }}
  >
              <div className="filters-panel-inner">
                {
    /* Categories filtering column */
  }
                <div className="filter-group">
                  <h4 className="filter-group-title text-mono-bold text-accent-red">CATEGORIES</h4>
                  <div className="filter-options-grid">
                    {categories.map((cat) => <button
    key={cat}
    onClick={() => setActiveCategory(cat)}
    className={`filter-option-btn text-mono ${activeCategory === cat ? "opt-active" : ""}`}
  >
                        {cat}
                      </button>)}
                  </div>
                </div>

                {
    /* Collections filtering column */
  }
                <div className="filter-group">
                  <h4 className="filter-group-title text-mono-bold text-accent-red">COLLECTIONS</h4>
                  <div className="filter-options-grid">
                    {collections.map((col) => <button
    key={col}
    onClick={() => setActiveCollection(col)}
    className={`filter-option-btn text-mono ${activeCollection === col ? "opt-active" : ""}`}
  >
                        {col}
                      </button>)}
                  </div>
                </div>

                {
    /* Reset button inside drawer */
  }
                <div className="filter-reset-cell">
                  <button onClick={handleReset} className="filter-clear-btn text-mono-bold">
                    <RefreshCw size={14} style={{ marginRight: "6px" }} /> RESET_ALL_FILTERS
                  </button>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>

        {
    /* Meta summary stats */
  }
        <div className="shop-stats-row">
          <span className="shop-stats-count text-mono">
            SILHOUETTES_FOUND: <span className="text-accent-red">{processedProducts.length}</span>
          </span>
          {(activeCategory !== "All" || activeCollection !== "All" || searchQuery) && <button onClick={handleReset} className="shop-quick-clear text-mono">
              [ CLEAR_ACTIVE_CRITERIA ]
            </button>}
        </div>

        {
    /* Catalog Grid list */
  }
        {processedProducts.length > 0 ? <motion.div layout className="shop-products-grid responsive-product-grid">
            <AnimatePresence mode="popLayout">
              {processedProducts.map((prod) => <motion.div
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
          </motion.div> : <motion.div
    className="shop-empty-state glass-effect"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
            <p className="empty-state-title text-mono-bold text-accent-red">DISSOLUTION: NO SILHOUETTES MATCHING</p>
            <p className="empty-state-desc text-body">
              No products found for the selected category, collection, or search term. Reset filters to reconnect with the system stock.
            </p>
            <button onClick={handleReset} className="empty-state-reset-btn text-mono-bold">
              [ RESET_SYSTEM_STOCK ]
            </button>
          </motion.div>}

      </div>
    </div>;
}
