import { Link } from "react-router-dom";
import { Instagram, Twitter, MessageSquare, ArrowUp } from "lucide-react";
import "./Footer.css";
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const shopLinks = [
    { name: "ALL PRODUCTS", path: "/shop" },
    { name: "NEW ARRIVALS", path: "/shop?filter=new" },
    { name: "SEASON CAPSULES", path: "/collections" },
    { name: "ARCHIVED CAPSULES", path: "/archive" }
  ];
  const infoLinks = [
    { name: "THE PHILOSOPHY", path: "/about" },
    { name: "FIELD LOOKBOOK", path: "/about#lookbook" },
    { name: "SIZING SCHEMA", path: "/about#sizing" },
    { name: "FIBRE INTEGRITY", path: "/about#care" }
  ];
  const supportLinks = [
    { name: "CONNECT TEAM", path: "/contact" },
    { name: "RETURNS PROTOCOL", path: "/contact#returns" },
    { name: "SHIPPING VELOCITY", path: "/contact#shipping" },
    { name: "FAQ TERMINAL", path: "/contact#faq" }
  ];
  return <footer className="footer-root">
      <div className="content-wrapper footer-wrapper">
        
        {
    /* Top Segment: Links and Brief Manifesto */
  }
        <div className="footer-top-row">
          {
    /* Brand Manifesto block */
  }
          <div className="footer-brand-column">
            <Link to="/" className="footer-brand-logo text-mono-bold">
              STREETWEAR <span className="text-accent-red">ARCHIVE</span>
            </Link>
            <p className="footer-manifesto-text">
              An architectural exploration of textile structures, heavyweight French loopbacks, and protective high-performance barriers built to endure.
            </p>
            
            {
    /* Social channels */
  }
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord Server">
                <MessageSquare size={18} />
              </a>
            </div>
          </div>

          {
    /* Links Columns */
  }
          <div className="footer-links-grid">
            {
    /* Column 1: Shop */
  }
            <div className="footer-links-column">
              <h4 className="footer-col-title text-mono-bold text-accent-red">CATALOG</h4>
              <ul className="footer-col-list">
                {shopLinks.map((link, i) => <li key={i}>
                    <Link to={link.path} className="footer-link text-mono">{link.name}</Link>
                  </li>)}
              </ul>
            </div>

            {
    /* Column 2: Info */
  }
            <div className="footer-links-column">
              <h4 className="footer-col-title text-mono-bold text-accent-red">STUDIO</h4>
              <ul className="footer-col-list">
                {infoLinks.map((link, i) => <li key={i}>
                    <Link to={link.path} className="footer-link text-mono">{link.name}</Link>
                  </li>)}
              </ul>
            </div>

            {
    /* Column 3: Customer Support */
  }
            <div className="footer-links-column">
              <h4 className="footer-col-title text-mono-bold text-accent-red">SUPPORT</h4>
              <ul className="footer-col-list">
                {supportLinks.map((link, i) => <li key={i}>
                    <Link to={link.path} className="footer-link text-mono">{link.name}</Link>
                  </li>)}
              </ul>
            </div>
          </div>
        </div>

        {
    /* Grand Title Overlay (Huge typography) */
  }
        <div className="footer-grand-banner">
          <h2 className="footer-grand-title">STREETWEAR</h2>
        </div>

        {
    /* Bottom Section: Copyright and Scroll To Top */
  }
        <div className="footer-bottom-row">
          <div className="footer-bottom-left text-mono">
            <span>© {currentYear} STREETWEAR ARCHIVE. COOPERATIVE PROTOCOL.</span>
            <span className="footer-meta-split hide-on-mobile">|</span>
            <span className="hide-on-mobile">COORDINATES: 35.6762° N, 139.6503° E</span>
          </div>

          <button
    onClick={scrollToTop}
    className="footer-scroll-top"
    aria-label="Scroll back to top"
  >
            <span className="text-mono hide-on-mobile">BACK_TO_TOP</span> <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>;
}
