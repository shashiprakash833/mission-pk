import { motion } from "motion/react";
import "./Button.css";
export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  ...props
}) {
  const baseClass = `btn-premium btn-premium-${variant} btn-premium-${size} ${fullWidth ? "btn-premium-full" : ""} ${className}`;
  return <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
    className={baseClass}
    {...props}
  >
      <span className="btn-premium-text">{children}</span>
    </motion.button>;
}
