import { useSearchParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { collections } from "../../data/collections";
import { products } from "../../data/products";
import Card from "../../components/Common/Card/Card";
import Button from "../../components/Common/Button/Button";
import "./CollectionsPage.css";
export default function CollectionsPage() {
  const [searchParams] = useSearchParams();
  const selectedId = searchParams.get("id");
  const selectedCollection = collections.find((col) => col.id === selectedId);
  const collectionProducts = selectedCollection ? products.filter((prod) => prod.collection === selectedCollection.name && !prod.isArchived) : [];
  return <div className="page-container collections-page-root">
      
      {
    /* CASE A: Specific capsule filtered view */
  }
      {selectedCollection ? <div className="capsule-detail-view">
          
          {
    /* Banner Hero of capsule */
  }
          <div className="capsule-banner scanline-overlay">
            <div className="capsule-banner-darkener" />
            <img
    src={selectedCollection.image}
    alt={selectedCollection.name}
    className="capsule-banner-img"
    referrerPolicy="no-referrer"
  />
            <div className="capsule-banner-content content-wrapper">
              <span className="capsule-banner-year text-mono">{selectedCollection.year}</span>
              <h1 className="capsule-banner-title text-display">{selectedCollection.name}</h1>
              <p className="capsule-banner-tag text-mono text-accent-red">{selectedCollection.tag}</p>
            </div>
          </div>

          <div className="content-wrapper section-padding">
            {
    /* Split specifications info block */
  }
            <div className="capsule-info-row">
              <div className="capsule-info-left">
                <span className="text-mono text-accent-red">[ THE_DESIGN_STATEMENT ]</span>
                <h2 className="capsule-statement-title">CONCEPTUAL MATRIX</h2>
              </div>
              <div className="capsule-info-right">
                <p className="capsule-statement-desc text-body-large">
                  {selectedCollection.description}
                </p>
                <Link to="/collections" className="capsule-return-link text-mono-bold">
                  ← VIEW ALL CAPSULES SCHEMA
                </Link>
              </div>
            </div>

            {
    /* Core filtered stock list */
  }
            <div className="capsule-products-section">
              <div className="capsule-products-header">
                <span className="text-mono text-gray-medium">ACTIVE_RELEASE_RECOGNIZED: {collectionProducts.length}</span>
              </div>

              {collectionProducts.length > 0 ? <div className="responsive-product-grid">
                  {collectionProducts.map((prod) => <Card key={prod.id} product={prod} />)}
                </div> : <div className="capsule-empty glass-effect text-center">
                  <p className="text-mono-bold text-accent-red">CATALOG_RECONSTRUCTION: STOCK_DRAINED</p>
                  <p className="text-body" style={{ color: "var(--color-gray-medium)", marginTop: "8px" }}>
                    Garments from this specific release have been cycled out. Check the master shop or archive catalog.
                  </p>
                </div>}
            </div>

          </div>
        </div> : (
    /* CASE B: Master Collections Index list */
    <div className="collections-index-view content-wrapper section-padding">
          <div className="collections-index-header">
            <span className="collections-index-meta text-mono text-accent-red">[ THE_CAPSULE_INDEX ]</span>
            <h1 className="collections-index-title text-display">THE DECLARED CAPSULES</h1>
            <p className="collections-index-subtitle text-subtitle">
              Unified design co-conspirators built around shared textile experiments and functional silhouettes.
            </p>
          </div>

          <div className="collections-index-grid">
            {collections.map((col, index) => <motion.div
      key={col.id}
      className="collections-index-card glass-effect"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
                <div className="col-index-img-box">
                  <img src={col.image} alt={col.name} className="col-index-img" referrerPolicy="no-referrer" />
                  <div className="col-index-cover" />
                </div>

                <div className="col-index-details">
                  <span className="col-index-year text-mono">{col.year}</span>
                  <h3 className="col-index-name">{col.name}</h3>
                  <span className="col-index-tag text-mono text-accent-red">{col.tag}</span>
                  <p className="col-index-desc text-body">{col.description}</p>
                  
                  <Link to={`/collections?id=${col.id}`}>
                    <Button variant="outline" size="md" className="col-index-btn">
                      EXPLORE CAPSULE
                    </Button>
                  </Link>
                </div>
              </motion.div>)}
          </div>
        </div>
  )}

    </div>;
}
