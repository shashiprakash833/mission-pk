import { useState } from "react";
import { motion } from "motion/react";
import { Mail, CheckCircle, ArrowRight } from "lucide-react";
import Button from "../Common/Button/Button";
import "./Newsletter.css";
export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
      setEmail("");
    }, 1500);
  };
  return <section className="newsletter-section section-padding">
      <div className="content-wrapper">
        <div className="newsletter-card-wrapper glass-effect scanline-overlay">
          {
    /* Border grid line accent */
  }
          <div className="newsletter-accent-bar" />

          <div className="newsletter-inner-layout">
            {!isSubscribed ? <div className="newsletter-form-block">
                <span className="newsletter-meta text-mono text-accent-red">
                  [ DROP_SIGNUP_CHAMBER_SECURE ]
                </span>
                <h2 className="newsletter-title text-section-title">
                  SECURE PRIVATE TRANSMISSIONS
                </h2>
                <p className="newsletter-desc text-subtitle">
                  Configure your connection. Receive early access coordinates, limited capsule releases, and exclusive design specifications.
                </p>

                <form onSubmit={handleSubmit} className="newsletter-form">
                  <div className="newsletter-input-group">
                    <Mail size={16} className="newsletter-input-icon" />
                    <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="ENTER_AUTHENTICATED_EMAIL"
    className="newsletter-email-input"
    required
    disabled={isLoading}
  />
                  </div>
                  <Button
    type="submit"
    variant="danger"
    size="lg"
    className="newsletter-submit-btn"
    disabled={isLoading}
  >
                    {isLoading ? "ESTABLISHING..." : "SUBSCRIBE"} <ArrowRight size={14} style={{ marginLeft: "6px" }} />
                  </Button>
                </form>
                <p className="newsletter-compliance text-mono">
                  WE ENGAGE IN ZERO SPAM PROTOCOLS. DE-REGISTRATION AVAILABLE VIA ONE-CLICK TERMINAL.
                </p>
              </div> : <motion.div
    className="newsletter-success-block"
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
                <div className="newsletter-success-icon-box">
                  <CheckCircle size={44} className="text-accent-red animate-glow" />
                </div>
                <h3 className="newsletter-success-title text-mono-bold">
                  CONNECTION ESTABLISHED // ACCREDITED
                </h3>
                <p className="newsletter-success-desc text-body">
                  Your communication vector has been registered. Initial drop-alerts and access credentials are dispatching to your terminal inbox. Welcome to the core.
                </p>
                <Button
    variant="outline"
    size="sm"
    onClick={() => setIsSubscribed(false)}
    className="newsletter-reset-btn"
  >
                  REGISTER ANOTHER CO-CONSPIRATOR
                </Button>
              </motion.div>}
          </div>
        </div>
      </div>
    </section>;
}
