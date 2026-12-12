import { useState } from "react";
import { motion } from "framer-motion";
import type { GalleryItem } from "../data";

const iconFor = (item: GalleryItem) =>
  item.section === "city-plan"
    ? "⌂"
    : item.section === "seals"
      ? "◈"
      : item.section === "crafts"
        ? "✳"
        : item.section === "archaeology"
          ? "⌕"
          : "▤";

export default function ImageCard({
  item,
  onClick,
  compact = false,
}: {
  item: GalleryItem;
  onClick: () => void;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.button
      className={`image-card ${compact ? "image-card-compact" : ""}`}
      onClick={onClick}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.18 }}
      aria-label={`View ${item.title}`}
    >
      <div className="image-card-media">
        {item.image && !failed ? (
          <img
            src={item.image}
            alt={item.imageAlt ?? item.title}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className={`image-placeholder ${item.image ? "image-placeholder-unavailable" : "image-placeholder-record"}`}
            aria-hidden="true"
          >
            <span className="placeholder-glyph">{iconFor(item)}</span>
            <span className="placeholder-word">
              {item.image ? "ARCHIVE IMAGE UNAVAILABLE" : "TEXT RECORD · NO PHOTO"}
            </span>
            {!item.image && item.imageNote && (
              <span className="placeholder-note">{item.imageNote}</span>
            )}
          </div>
        )}
        <div className="image-hover">
          <span>↗</span>
          <b>View object</b>
        </div>
        <span className="image-card-index">
          {item.period?.split(",")[0] || "IN THE COLLECTION"}
        </span>
      </div>
      <div className="image-card-info">
        <h3>{item.title}</h3>
        {item.material && <p className="image-material">{item.material}</p>}
        <p className="image-description">{item.description}</p>
        <div className="image-card-meta">
          {item.location && <span>⌖ {item.location}</span>}
          <span className="image-open">
            DETAILS <b>↗</b>
          </span>
        </div>
      </div>
    </motion.button>
  );
}
