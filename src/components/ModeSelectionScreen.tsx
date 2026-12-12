import { motion } from "framer-motion";

interface Props {
  onOpen3D: () => void;
  onOpen2D: () => void;
}

const features3D = [
  "Explore a reconstructed museum in real time",
  "Switch between first and third person",
  "Collect a complimentary visitor pass",
  "Open the monumental gate and walk inside",
  "Inspect twelve hand-built artifact models",
  "Discover six galleries at your own pace",
];

const features2D = [
  "Browse a curated visual collection",
  "Read object labels and archaeological context",
  "See art, craft, cities and daily life",
  "Open full-screen object details",
  "Follow a timeline from early settlements onward",
  "No download or ticket required",
];

function ModeCard({
  mode,
  onClick,
}: {
  mode: "3d" | "2d";
  onClick: () => void;
}) {
  const is3D = mode === "3d";
  const features = is3D ? features3D : features2D;
  return (
    <motion.article
      className={`mode-card ${is3D ? "mode-card-3d" : "mode-card-2d"}`}
      whileHover={{ y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 250, damping: 22 }}
    >
      <div className="mode-card-topline">
        <span>{is3D ? "IMMERSIVE EXPERIENCE" : "DIGITAL COLLECTION"}</span>
        <i>{is3D ? "01" : "02"}</i>
      </div>
      <div
        className={`mode-card-icon ${is3D ? "" : "icon-blue"}`}
        aria-hidden="true"
      >
        {is3D ? (
          <span className="icon-glyph">⌘</span>
        ) : (
          <span className="icon-glyph">▧</span>
        )}
      </div>
      <p className="eyebrow">
        {is3D ? "STEP INTO THE INDUS WORLD" : "A CLOSER LOOK AT THE COLLECTION"}
      </p>
      <h2>{is3D ? "3D Explorer" : "2D Gallery"}</h2>
      <p className="mode-card-subtitle">
        {is3D ? "Walk through history." : "A visual journey through time."}
      </p>
      <div className="mode-card-rule" />
      <ul className="mode-feature-list">
        {features.map((feature) => (
          <li key={feature}>
            <span className="checkmark">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        className={`mode-cta ${is3D ? "cta-gold" : "cta-blue"}`}
        onClick={onClick}
      >
        {is3D ? "ENTER THE MUSEUM" : "EXPLORE THE GALLERY"}{" "}
        <span aria-hidden="true">↗</span>
      </button>
      <div className="mode-card-glow" aria-hidden="true" />
    </motion.article>
  );
}

export default function ModeSelectionScreen({ onOpen3D, onOpen2D }: Props) {
  return (
    <div className="mode-screen">
      <div className="mode-atmosphere" aria-hidden="true" />
      <div className="mode-grid" aria-hidden="true" />
      <div className="mode-arch-silhouette" aria-hidden="true">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="arch-fade" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#725b32" stopOpacity=".04" />
              <stop offset="1" stopColor="#b5904e" stopOpacity=".25" />
            </linearGradient>
          </defs>
          <path
            fill="url(#arch-fade)"
            d="M0 330h90V190h62v140h65V115h48v215h60V160h32v170h83V92h52v238h68V150h32v180h91V65h60v265h54V180h44v150h79V110h62v220h78V165h36v165h77V92h58v238h83V170h49v160h61V120h60v210h90v30H0z"
          />
          <path
            d="M0 332h1440M110 188h30m136-74h26m189-22h28m240-27h35m178 42h30m152-45h34"
            fill="none"
            stroke="#d9b76e"
            strokeOpacity=".22"
            strokeWidth="2"
          />
        </svg>
      </div>
      <header className="mode-header">
        <div className="museum-mark" aria-hidden="true">
          <span>H</span>
          <i />
        </div>
        <p className="eyebrow mode-overline">
          AN INTERACTIVE ARCHAEOLOGICAL EXPERIENCE
        </p>
        <h1>
          Harappan <em>Civilization</em>
          <br className="mobile-title-break" /> Museum
        </h1>
        <p className="mode-subhead">
          c. 3300–1300 BCE <span>·</span> Indus Valley <span>·</span> South Asia
        </p>
        <div className="gold-divider">
          <i />
          <span>✦</span>
          <i />
        </div>
        <p className="mode-intro">
          Choose how you would like to explore one of the ancient world’s great
          urban traditions.
        </p>
      </header>

      <section className="mode-cards" aria-label="Choose a museum experience">
        <ModeCard mode="3d" onClick={onOpen3D} />
        <ModeCard mode="2d" onClick={onOpen2D} />
      </section>

      <footer className="mode-footer">
        <span className="footer-seal">✳</span>
        <span>
          Switch between the walking museum and the digital gallery at any time.
        </span>
        <span className="footer-seal">✳</span>
      </footer>
      <div className="mode-copyright">
        A learning experience grounded in archaeological evidence ·
        Interpretations are identified as such
      </div>
    </div>
  );
}
