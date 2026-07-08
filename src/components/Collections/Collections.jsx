import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { collections } from "../../data/collections";
import "./Collections.css";
export default function Collections() {
  return <section className="collections-section section-padding">
      <div className="content-wrapper">
        {
    /* Header Block */
  }
        <div className="collections-header-block">
          <div className="collections-header-meta text-mono text-accent-red">
            [ SEASONAL_CAPSULE_INDEX ]
          </div>
          <h2 className="collections-header-title text-section-title">
            DESIGNED COHORTS & CAPSULES
          </h2>
          <p className="collections-header-subtitle text-subtitle">
            Curated garments linked by unified philosophical inquiry and chemical fabric treatments.
          </p>
        </div>

        {
    /* Collections Grid */
  }
        <div className="collections-bento-grid">
          {collections.map((col, index) => <motion.div
    key={col.id}
    className={`collections-card-wrapper col-grid-item-${index + 1}`}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay: index * 0.15 }}
  >
              <Link to={`/collections?id=${col.id}`} className="collections-card-link">
                <div className="collections-img-container">
                  <div className="collections-card-overlay" />
                  <img
    src={col.image}
    alt={col.name}
    className="collections-card-image"
    referrerPolicy="no-referrer"
    loading="lazy"
  />
                </div>

                <div className="collections-card-details">
                  <div className="collections-card-upper">
                    <span className="collections-card-year text-mono">{col.year}</span>
                    <h3 className="collections-card-name">{col.name}</h3>
                  </div>

                  <p className="collections-card-tag text-mono">{col.tag}</p>
                  <p className="collections-card-desc text-body">{col.description}</p>

                  <div className="collections-card-cta text-mono-bold">
                    EXPLORE CAPSULE <span className="cta-arrow">→</span>
                  </div>
                </div>
              </Link>
            </motion.div>)}
        </div>
      </div>
    </section>;
}
