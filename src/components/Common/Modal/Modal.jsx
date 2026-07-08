import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import "./Modal.css";
export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  return <AnimatePresence>
      {isOpen && <div className="modal-root">
          {
    /* Backdrop Overlay */
  }
          <motion.div
    className="modal-backdrop"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  />

          {
    /* Modal Card Content */
  }
          <motion.div
    className="modal-card glass-effect"
    initial={{ opacity: 0, scale: 0.95, y: 15 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95, y: 15 }}
    transition={{ type: "spring", damping: 25, stiffness: 350 }}
    role="dialog"
    aria-modal="true"
  >
            {
    /* Modal Header */
  }
            <div className="modal-header">
              {title ? <h3 className="modal-title">{title}</h3> : <div />}
              <button
    onClick={onClose}
    className="modal-close-btn"
    aria-label="Close modal"
  >
                <X size={20} />
              </button>
            </div>

            {
    /* Modal Body */
  }
            <div className="modal-body-content">
              {children}
            </div>
          </motion.div>
        </div>}
    </AnimatePresence>;
}
