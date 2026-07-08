import { motion } from "motion/react";
import { Ruler, Sparkles, HeartHandshake, Eye } from "lucide-react";
import "./About.css";
export default function About() {
  const manifestoPoints = [
    {
      num: "01",
      title: "DENSER Loopbacks",
      desc: "Our materials are milled exclusively in Portugal using heavy organic yarns, forming structured 500GSM armor that shields you from cold environments."
    },
    {
      num: "02",
      title: "ARCHITECTURAL FIT",
      desc: "Every cut is designed from scratch, utilizing precise pattern engineering to create comfortable, relaxed, dropped-shoulder shapes."
    },
    {
      num: "03",
      title: "SLOW RELEASES",
      desc: "We do not believe in excessive stock volumes or trend chasing. We produce seasonal capsules, releasing garments only when they meet material integrity."
    }
  ];
  const sizeTable = [
    { size: "S", chest: "118 cm", shoulder: "54 cm", length: "66 cm", sleeve: "60 cm" },
    { size: "M", chest: "124 cm", shoulder: "56 cm", length: "68 cm", sleeve: "61 cm" },
    { size: "L", chest: "130 cm", shoulder: "58 cm", length: "70 cm", sleeve: "62 cm" },
    { size: "XL", chest: "136 cm", shoulder: "60 cm", length: "72 cm", sleeve: "63 cm" }
  ];
  return <div className="page-container about-page-root">
      
      {
    /* Hero Banner */
  }
      <div className="about-hero scanline-overlay">
        <div className="about-hero-darkener" />
        <img
    src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1920"
    alt="Studio Fabric Weave"
    className="about-hero-img"
    referrerPolicy="no-referrer"
  />
        <div className="about-hero-content content-wrapper">
          <span className="about-hero-meta text-mono text-accent-red">[ ATELIER_STUDIO_MANIFESTO ]</span>
          <h1 className="about-hero-title text-display">THE ATELIER MANIFESTO</h1>
        </div>
      </div>

      <div className="content-wrapper section-padding">
        
        {
    /* Split Manifesto statement */
  }
        <div className="about-split-row">
          <div className="about-split-left">
            <h2 className="about-section-title text-section-title">FUNCTIONAL REALITY</h2>
          </div>
          <div className="about-split-right">
            <p className="about-lead text-body-large">
              Streetwear Archive operates as an independent design atelier. We explore the intersection of functional utility and high-end minimalism, creating garments that act as a shelter for modern urban dwellers.
            </p>
            <p className="about-text text-body">
              Founded under the thesis of textile resistance, we refuse the fast-fashion loop. Every garment starts as raw organic fibers, woven to exact weight parameters, dyed using chemical-free pigment pools, and finished with custom hand distress details. Our garments are designed to last a lifetime, changing and picking up natural beauty with physical wear.
            </p>
          </div>
        </div>

        {
    /* Pillars Grid */
  }
        <div className="about-pillars-grid">
          {manifestoPoints.map((pt, i) => <motion.div
    key={i}
    className="about-pillar-card glass-effect"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: i * 0.1 }}
  >
              <span className="pillar-num text-mono">{pt.num}</span>
              <h3 className="pillar-title">{pt.title}</h3>
              <p className="pillar-desc text-body">{pt.desc}</p>
            </motion.div>)}
        </div>

        {
    /* Sizing Schema block */
  }
        <div id="sizing" className="about-sizing-section">
          <div className="about-sizing-header">
            <div className="sizing-header-left">
              <Ruler className="text-accent-red" size={24} />
              <h2 className="about-section-title text-section-title" style={{ marginLeft: "12px" }}>SIZING SCHEMA</h2>
            </div>
            <p className="sizing-header-desc text-subtitle">
              Our silhouettes are tailored with an intentional oversized fit. Review standard specs below.
            </p>
          </div>

          <div className="sizing-table-wrapper glass-effect">
            <table className="sizing-table">
              <thead>
                <tr className="text-mono">
                  <th>SIZE</th>
                  <th>CHEST WIDTH</th>
                  <th>SHOULDER DROP</th>
                  <th>BACK LENGTH</th>
                  <th>SLEEVE LENGTH</th>
                </tr>
              </thead>
              <tbody>
                {sizeTable.map((row, idx) => <tr key={idx} className="text-mono">
                    <td className="text-accent-red font-bold">{row.size}</td>
                    <td>{row.chest}</td>
                    <td>{row.shoulder}</td>
                    <td>{row.length}</td>
                    <td>{row.sleeve}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>
          <p className="sizing-footnote text-mono">
            * NOTE: All measurements are taken flat. Tolerance parameter is ±1.5cm.
          </p>
        </div>

        {
    /* Fibre Integrity / Care block */
  }
        <div id="care" className="about-care-section">
          <div className="about-care-grid">
            <div className="about-care-info">
              <Sparkles className="text-accent-red" size={28} style={{ marginBottom: "12px" }} />
              <h2 className="about-section-title text-section-title">FIBRE CARE SCHEMAS</h2>
              <p className="about-text text-body" style={{ marginTop: "16px", color: "var(--color-gray-medium)" }}>
                Streetwear Archive garments are built from heavy, authentic materials. Proper maintenance is vital to preserve shape structures and vintage surface dyes over time.
              </p>

              <div className="care-specs-list">
                <div className="care-spec-item">
                  <HeartHandshake className="text-accent-red" size={20} />
                  <div className="care-spec-text">
                    <h4 className="care-spec-title text-mono-bold">THE DRY PROTOCOL</h4>
                    <p className="care-spec-desc text-body">Never machine tumble-dry. Heavy weight cottons will shrink slightly and lose soft loopback densities. Air dry flat.</p>
                  </div>
                </div>

                <div className="care-spec-item">
                  <Eye className="text-accent-red" size={20} />
                  <div className="care-spec-text">
                    <h4 className="care-spec-title text-mono-bold">DYE SHIELDING</h4>
                    <p className="care-spec-desc text-body">Pigment dyed garments are sensitive to bleach and intense chemical detergents. Wash inside-out with soft agents.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-care-visual scanline-overlay">
              <img
    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800"
    alt="Studio textile close up"
    className="about-care-img"
    referrerPolicy="no-referrer"
  />
            </div>
          </div>
        </div>

      </div>
    </div>;
}
