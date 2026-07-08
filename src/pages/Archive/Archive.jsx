import { products } from "../../data/products";
import Card from "../../components/Common/Card/Card";
import "./Archive.css";
export default function Archive() {
  const archivedProducts = products.filter((prod) => prod.isArchived);
  return <div className="page-container archive-page-root">
      <div className="content-wrapper section-padding">
        
        {
    /* Archive title */
  }
        <div className="archive-header-block">
          <span className="archive-header-meta text-mono text-accent-red">[ THE_GARMENT_VAULT_SCHEMA ]</span>
          <h1 className="archive-header-title text-display">THE VAULTED ARCHIVE</h1>
          <p className="archive-header-subtitle text-subtitle">
            Discontinued prototypes, historical cohorts, and restricted release silhouettes. Available for auditing purposes or extreme custom commissions.
          </p>
        </div>

        {
    /* Technical Vault Alert */
  }
        <div className="archive-alert-box glass-effect scanline-overlay">
          <p className="archive-alert-title text-mono-bold text-accent-red">!!! DECLARED SECURITY PROTOCOL !!!</p>
          <p className="archive-alert-desc text-body">
            Garments detailed below are classified as historic collections. Size volumes are extremely scarce. Standard discounts and returns do not apply to vaulted item shipments.
          </p>
        </div>

        {
    /* Grid list */
  }
        {archivedProducts.length > 0 ? <div className="archive-products-section">
            <h3 className="archive-section-title text-mono">[ DETECTED_VAULT_ITEMS: {archivedProducts.length} ]</h3>
            <div className="responsive-product-grid">
              {archivedProducts.map((prod) => <Card key={prod.id} product={prod} />)}
            </div>
          </div> : <div className="archive-empty glass-effect text-center">
            <p className="text-mono text-accent-red">DATABASE_MUTATION: VAULT_LOCKED</p>
            <p className="text-body" style={{ color: "var(--color-gray-medium)", marginTop: "8px" }}>
              All vaulted items have been temporarily withdrawn for maintenance. Reconnect later.
            </p>
          </div>}

      </div>
    </div>;
}
