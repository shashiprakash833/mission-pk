import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../Common/Button/Button";
import "./Hero.css";
export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", damping: 20, stiffness: 100 }
    }
  };
  return <section className="hero-section scanline-overlay">
      {
    /* Background Image Panel */
  }
      <div className="hero-bg-container">
        <div className="hero-bg-darkener" />
        <img
    src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1920"
    alt="Streetwear Hero Background"
    className="hero-bg-img"
    referrerPolicy="no-referrer"
  />
      </div>

      {
    /* Hero Core Content */
  }
      <div className="hero-content-wrapper content-wrapper">
        <motion.div
    className="hero-text-block"
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >
          {
    /* Collection Subtitle */
  }
          <motion.div className="hero-pretitle text-mono text-accent-red" variants={itemVariants}>
            [ NOW AVAILABLE / VOL. 27 CAP DROP ]
          </motion.div>

          {
    /* Main Title */
  }
          <motion.h1 className="hero-main-title text-display" variants={itemVariants}>
            ARCHITECTURAL APPAREL <br />
            <span className="hero-title-hollow">FOR CYBER DISSENT</span>
          </motion.h1>

          {
    /* Body Intro Paragraph */
  }
          <motion.p className="hero-description text-body-large" variants={itemVariants}>
            Engineered utility, heavyweight Japanese raw-edge canvases, and high-density 500GSM
            French terry cuts built to resist digital and physical entropy.
          </motion.p>

          {
    /* CTA Buttons */
  }
          <motion.div className="hero-buttons-container" variants={itemVariants}>
            <Link to="/shop">
              <Button size="xl" className="hero-cta-primary">
                DISCOVER THE DROP <ArrowRight size={16} className="hero-cta-arrow" />
              </Button>
            </Link>
            <Link to="/collections">
              <Button size="xl" variant="outline" className="hero-cta-secondary">
                EXPLORE CAPSULES
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {
    /* Scroll indicator */
  }
      <div className="hero-scroll-indicator">
        <span className="hero-scroll-text text-mono">SCROLL_DOWN</span>
        <motion.div
    animate={{ y: [0, 8, 0] }}
    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
    className="hero-scroll-arrow"
  >
          <ChevronDown size={14} />
        </motion.div>
      </div>
    </section>;
}
