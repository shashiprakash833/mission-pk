import { useState } from "react";
import { motion } from "motion/react";
import { Quote, Instagram, ExternalLink } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import "./Community.css";
export default function Community() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const lookbookImages = [
    {
      url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600",
      tag: "@alpha_grid_0",
      item: "C-01 Cyberpunk Tee"
    },
    {
      url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
      tag: "@red_phantom",
      item: "S-01 Specter Runners"
    },
    {
      url: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=600",
      tag: "@decay_knit",
      item: "C-02 Frayed Beanie"
    },
    {
      url: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&q=80&w=600",
      tag: "@stealth_caps",
      item: "M-02 Glitch Sweater"
    }
  ];
  return <section className="community-section section-padding">
      <div className="content-wrapper">
        {
    /* Section Header */
  }
        <div className="community-header-layout">
          <span className="community-header-meta text-mono text-accent-red">[ COMMUNITY_COMMUNICATIONS ]</span>
          <h2 className="community-header-title text-section-title">THE LOOKBOOK // CO-CONSPIRATORS</h2>
          <p className="community-header-subtitle text-subtitle">
            Streetwear is a collective language. View global alignments and authentic field reports.
          </p>
        </div>

        <div className="community-grid">
          {
    /* Left Block - Testimonials Carousel */
  }
          <div className="community-reviews-block">
            <div className="reviews-card glass-effect">
              <div className="reviews-quote-icon">
                <Quote size={28} className="text-accent-red" />
              </div>

              {
    /* Text area */
  }
              <div className="reviews-carousel-window">
                {testimonials.map((test, index) => {
    if (index !== activeTestimonial) return null;
    return <motion.div
      key={test.id}
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -15 }}
      transition={{ duration: 0.3 }}
      className="reviews-quote-item"
    >
                      <p className="reviews-quote-text">“{test.text}”</p>
                      
                      <div className="reviews-author-meta">
                        <img
      src={test.avatar}
      alt={test.username}
      className="reviews-author-avatar"
      referrerPolicy="no-referrer"
      loading="lazy"
    />
                        <div className="reviews-author-info">
                          <p className="reviews-author-name text-mono-bold">{test.username}</p>
                          <p className="reviews-author-loc text-mono">{test.location}</p>
                        </div>
                      </div>

                      <div className="reviews-product-tag">
                        <span className="reviews-tag-label text-mono">VERIFIED ACQUISITION: </span>
                        <span className="reviews-tag-item text-mono-bold text-accent-red">{test.itemPurchased}</span>
                      </div>
                    </motion.div>;
  })}
              </div>

              {
    /* Carousel Indicators */
  }
              <div className="reviews-nav-indicators">
                {testimonials.map((_, i) => <button
    key={i}
    onClick={() => setActiveTestimonial(i)}
    className={`reviews-ind-dot ${activeTestimonial === i ? "ind-active" : ""}`}
    aria-label={`Go to review ${i + 1}`}
  />)}
              </div>
            </div>
          </div>

          {
    /* Right Block - Lookbook / Instagram Fit Grid */
  }
          <div className="community-gallery-block">
            <div className="gallery-header-row">
              <span className="gallery-header-label text-mono">
                FIELD_FITS / #STREETWEARARCHIVE
              </span>
              <a
    href="https://instagram.com"
    target="_blank"
    rel="noreferrer"
    className="gallery-header-link text-mono-bold"
  >
                JOIN INSTAGRAM <Instagram size={14} style={{ marginLeft: "4px" }} />
              </a>
            </div>

            {
    /* Instagram Grid (Desktop: 4 columns, Tablet: 2 columns, Mobile: 2 columns) */
  }
            <div className="gallery-grid">
              {lookbookImages.map((img, i) => <div key={i} className="gallery-item-wrapper">
                  <div className="gallery-item-img-container">
                    <img
    src={img.url}
    alt={`Streetwear Lookbook fit ${i}`}
    className="gallery-item-img"
    referrerPolicy="no-referrer"
    loading="lazy"
  />
                    {
    /* Hover detail overlay */
  }
                    <div className="gallery-item-hover">
                      <div className="gallery-hover-meta">
                        <p className="gallery-hover-user text-mono-bold">{img.tag}</p>
                        <p className="gallery-hover-item text-mono">{img.item}</p>
                      </div>
                      <ExternalLink size={16} className="gallery-hover-icon" />
                    </div>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
}
