import { motion } from "motion/react";
import { ShieldCheck, Cpu, RefreshCw } from "lucide-react";
import "./BrandStory.css";
export default function BrandStory() {
  const specList = [
    {
      icon: <ShieldCheck size={20} className="text-accent-red" />,
      title: "500GSM SHIELD WEIGHT",
      desc: "Our heaviest loopback French terry builds provide literal structure, insulating you from the physical environment."
    },
    {
      icon: <Cpu size={20} className="text-accent-red" />,
      title: "TECHNICAL BARRIERS",
      desc: "Water repellent nylon membranes, AquaGuard zippers, and custom seam sealing designed to repel harsh atmospheric forces."
    },
    {
      icon: <RefreshCw size={20} className="text-accent-red" />,
      title: "PHYSICAL ENTROPY",
      desc: "Garment dyed, pre-shrunk, and volcanic acid washed. Hand-distressed seams ensure items age beautifully over decades."
    }
  ];
  return <section className="story-section section-padding">
      <div className="content-wrapper">
        <div className="story-grid">
          {
    /* Left Block - Image Montage */
  }
          <motion.div
    className="story-image-block"
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
  >
            <div className="story-img-outer scanline-overlay">
              <img
    src="https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&q=80&w=800"
    alt="Streetwear model technical posture"
    className="story-main-img"
    referrerPolicy="no-referrer"
    loading="lazy"
  />
              <div className="story-img-tag text-mono">[ SEAMLESS COHESION ]</div>
            </div>
            
            {
    /* Embedded decorative quote card */
  }
            <div className="story-badge-floating glass-effect">
              <p className="story-badge-title text-mono-bold text-accent-red">MODEL // ATH-9</p>
              <p className="story-badge-desc text-mono">STABILITY TESTING PASSES</p>
            </div>
          </motion.div>

          {
    /* Right Block - Philosophical Description */
  }
          <motion.div
    className="story-content-block"
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: 0.2 }}
  >
            <span className="story-meta text-mono text-accent-red">[ THE_PHILOSOPHY_STATION ]</span>
            <h2 className="story-title text-section-title">
              FUNCTIONAL FORCES // REAL APPAREL
            </h2>
            <p className="story-lead-text text-body-large">
              Streetwear is not a temporary graphic printed on cheap fabric. It is a protective, structural shell configured for the modern cyber-citizen.
            </p>
            <p className="story-body-text text-body">
              At Streetwear Archive, we do not operate on fast-fashion calendars. We develop limited seasonal capsules centered around material integrity. Every thread is sourced from organic cotton fields, spun into dense loopback structures in Portugal, and hand-distressed by local artisans.
            </p>

            {
    /* Technical Highlights list */
  }
            <div className="story-specs-list">
              {specList.map((spec, i) => <div key={i} className="story-spec-item">
                  <div className="story-spec-icon-box">
                    {spec.icon}
                  </div>
                  <div className="story-spec-info">
                    <h4 className="story-spec-title text-mono-bold">{spec.title}</h4>
                    <p className="story-spec-desc text-body">{spec.desc}</p>
                  </div>
                </div>)}
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
}
