import { useEffect, useState } from "react";
import { motion } from "motion/react";
import "./Loader.css";
export default function Loader({ fullPage = true }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);
  const progressValue = progress > 100 ? 100 : progress;
  return <div className={`loader-container ${fullPage ? "loader-fullpage" : ""}`}>
      <div className="loader-content">
        {
    /* Core spinner ring */
  }
        <div className="loader-spinner-wrapper">
          <div className="loader-spinner-outer" />
          <div className="loader-spinner-inner" />
          <div className="loader-logo-char">X</div>
        </div>

        {
    /* Techwear technical metadata lines */
  }
        <div className="loader-meta">
          <span className="loader-meta-label text-mono">SYSTEM_INITIALIZATION</span>
          <span className="loader-meta-value text-mono text-accent-red">ONLINE</span>
        </div>

        {
    /* Real-time progressive counter */
  }
        <motion.div
    className="loader-percentage text-display"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
          {progressValue}%
        </motion.div>

        {
    /* Tech line progress bar */
  }
        <div className="loader-bar-bg">
          <motion.div
    className="loader-bar-fill"
    animate={{ width: `${progressValue}%` }}
    transition={{ duration: 0.1 }}
  />
        </div>
      </div>
    </div>;
}
