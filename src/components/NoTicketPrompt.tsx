import { useEffect } from "react";
import { motion } from "framer-motion";

export default function NoTicketPrompt({
  onClose,
  onCounter,
}: {
  onClose: () => void;
  onCounter: () => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 4500);
    return () => window.clearTimeout(timer);
  }, [onClose]);
  return (
    <motion.div
      className="no-ticket-wrap"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
    >
      <div className="no-ticket-icon">⌑</div>
      <div className="no-ticket-copy">
        <span className="eyebrow">VISITOR ACCESS</span>
        <h3>Entry requires a visitor pass.</h3>
        <p>Please collect your free ticket at the counter first.</p>
        <div className="counter-direction">
          <span className="direction-arrow">←</span> THE VISITOR DESK
        </div>
      </div>
      <div className="no-ticket-actions">
        <button onClick={onCounter}>
          SHOW ME THE DESK <span>↗</span>
        </button>
        <button className="no-ticket-dismiss" onClick={onClose}>
          Dismiss
        </button>
      </div>
    </motion.div>
  );
}
