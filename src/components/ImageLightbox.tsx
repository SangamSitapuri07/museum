import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { GalleryItem } from "../data";
import { GALLERY_SECTIONS } from "../data";

export default function ImageLightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const current = items[index];
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [current?.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft")
        onIndex((index - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") onIndex((index + 1) % items.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("lightbox-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("lightbox-open");
    };
  }, [index, items.length, onClose, onIndex]);

  if (!current) return null;
  const sectionTitle =
    GALLERY_SECTIONS.find((section) => section.id === current.section)?.label ??
    "Collection";
  const details = [
    ["Period", current.period],
    ["Material", current.material],
    ["Dimensions", current.dimensions],
    ["Found at", current.location],
    ["Now held", current.currentLocation],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <motion.div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close image details"
      >
        ×
      </button>
      <div className="lightbox-counter">
        {String(index + 1).padStart(2, "0")} <span>/</span>{" "}
        {String(items.length).padStart(2, "0")}
      </div>
      <div className="lightbox-layout">
        <div className="lightbox-visual">
          <div className="lightbox-image-wrap">
            {!imageFailed ? (
              <img
                key={current.id}
                src={current.image}
                alt={current.title}
                onError={() => setImageFailed(true)}
              />
            ) : null}
            {imageFailed && (
              <div className="lightbox-placeholder">
                <span>◈</span>
                <small>ARCHIVE IMAGE UNAVAILABLE</small>
              </div>
            )}
          </div>
          <button
            className="lightbox-arrow previous"
            onClick={() => onIndex((index - 1 + items.length) % items.length)}
            aria-label="Previous object"
          >
            ‹
          </button>
          <button
            className="lightbox-arrow next"
            onClick={() => onIndex((index + 1) % items.length)}
            aria-label="Next object"
          >
            ›
          </button>
          <div className="lightbox-image-caption">
            <span>COLLECTION IMAGE</span>
            <span>{current.license || "Historical object"}</span>
          </div>
        </div>
        <motion.aside
          className="lightbox-details"
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <p className="eyebrow lightbox-section">
            {sectionTitle} <span>·</span> Object record
          </p>
          <h2>{current.title}</h2>
          <div className="detail-hairline" />
          <div className="lightbox-facts">
            {details.map(([label, value]) => (
              <div className="fact-row" key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <section className="detail-section">
            <h3>Object note</h3>
            <p>{current.description}</p>
          </section>
          {current.artInfo && (
            <section className="detail-section analysis-section">
              <h3>
                <span>✳</span> Looking closer
              </h3>
              {Object.entries(current.artInfo).map(([label, value]) => (
                <p key={label}>
                  <b>{label}:</b> {value}
                </p>
              ))}
            </section>
          )}
          {current.significance && (
            <section className="detail-callout">
              <h3>Why it matters</h3>
              <p>{current.significance}</p>
            </section>
          )}
          {current.uncertainties && (
            <section className="detail-callout uncertainty">
              <h3>What remains uncertain</h3>
              <p>{current.uncertainties}</p>
            </section>
          )}
          <div className="detail-tags">
            {current.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {current.source && (
            <p className="detail-source">
              Image / record: {current.source}. Captions distinguish documented
              features from interpretation.
            </p>
          )}
        </motion.aside>
      </div>
    </motion.div>
  );
}
