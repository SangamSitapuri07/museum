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
  const imageKindLabel = current.imageCredit
    ? current.imageCredit.kind === "photograph"
      ? "PHOTO"
      : current.imageCredit.kind === "illustration"
        ? "DIAGRAM"
        : "ARCHIVAL REPRODUCTION"
    : "TEXT-ONLY RECORD · NO IMAGE";
  const rightsStatusPrefix =
    current.imageCredit?.license === "Public domain"
      ? "Public-domain status:"
      : current.imageCredit?.license.startsWith("CC0")
        ? "Dedicated under"
        : "Licensed under";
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
            {current.image && !imageFailed ? (
              <img
                key={current.id}
                src={current.image}
                alt={current.imageAlt ?? current.title}
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="lightbox-placeholder">
                <span>◈</span>
                <small>
                  {current.image ? "ARCHIVE IMAGE UNAVAILABLE" : "TEXT-ONLY ARCHIVE RECORD"}
                </small>
                {!current.image && current.imageNote && (
                  <p>{current.imageNote}</p>
                )}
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
            <span>
              {current.imageCredit
                ? `${imageKindLabel} · ${current.imageCredit.creator}`
                : imageKindLabel}
            </span>
            {current.imageCredit?.licenseUrl ? (
              <a
                href={current.imageCredit.licenseUrl}
                target="_blank"
                rel="noreferrer"
              >
                {current.imageCredit.license} ↗
              </a>
            ) : (
              <span>{current.imageCredit?.license ?? "RIGHTS-CLEARED IMAGE PENDING"}</span>
            )}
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
          <section className="detail-source" aria-label="Image attribution">
            {current.imageCredit ? (
              <>
                <span className="detail-source-label">IMAGE CREDIT</span>
                <p>
                  {current.imageCredit.creator}, “{current.imageCredit.title}.”{" "}
                  {current.imageCredit.sourceUrl && (
                    <>
                      <a
                        href={current.imageCredit.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Source record ↗
                      </a>
                      {" · "}
                    </>
                  )}
                  {current.imageCredit.licenseUrl ? (
                    <>
                      {rightsStatusPrefix}{" "}
                      <a
                        href={current.imageCredit.licenseUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {current.imageCredit.license}
                      </a>
                      .
                    </>
                  ) : (
                    current.imageCredit.license
                  )}
                </p>
                {current.imageCredit.originalFileUrl && (
                  <p className="detail-source-note">
                    Original file: {" "}
                    <a
                      href={current.imageCredit.originalFileUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open source file ↗
                    </a>
                  </p>
                )}
                {current.imageCredit.modificationNote && (
                  <p className="detail-source-note">
                    {current.imageCredit.modificationNote}
                  </p>
                )}
                {current.imageNote && (
                  <p className="detail-source-note">{current.imageNote}</p>
                )}
                {current.source && current.source !== "Wikimedia Commons" && (
                  <p className="detail-source-note">
                    Collection record: {current.source}.
                  </p>
                )}
              </>
            ) : (
              <>
                <span className="detail-source-label">IMAGE NOTE</span>
                <p>
                  {current.imageNote ??
                    (current.image
                      ? "The local image could not be loaded."
                      : "No locally displayed photograph has been selected for this record.")}
                </p>
              </>
            )}
          </section>
        </motion.aside>
      </div>
    </motion.div>
  );
}
