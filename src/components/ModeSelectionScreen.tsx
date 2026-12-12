interface Props {
  onOpen3D: () => void;
  onOpen2D: () => void;
}

function MuseumPlan() {
  return (
    <figure className="mode-plan">
      <div className="mode-plan-heading">
        <span>VISITOR ROUTE · SCHEMATIC</span>
        <span className="mode-plan-north">N <i aria-hidden="true">↑</i></span>
      </div>
      <svg
        className="mode-plan-drawing"
        viewBox="0 0 360 400"
        fill="none"
        aria-hidden="true"
      >
        <path className="plan-outline" d="M64 32H296V354H220M140 354H64V32Z" />
        <path className="plan-wall" d="M144 32V72M144 94V132M144 154V192M144 214V252M144 274V310M216 32V72M216 94V132M216 154V192M216 214V252M216 274V310" />
        <path className="plan-wall" d="M64 96H114M134 96H144M216 96H226M246 96H296M64 160H114M134 160H144M216 160H226M246 160H296M64 224H114M134 224H144M216 224H226M246 224H296M64 288H114M134 288H144M216 288H226M246 288H296" />
        <path className="plan-thin" d="M64 56H144M216 56H296M64 120H144M216 120H296M64 184H144M216 184H296M64 248H144M216 248H296M64 312H140M220 312H296" />
        <path className="plan-route" d="M180 350V326V300V268V236V204V172V140V108V76V44" />
        <circle className="plan-stop" cx="180" cy="300" r="4" />
        <circle className="plan-stop" cx="180" cy="236" r="4" />
        <circle className="plan-stop" cx="180" cy="172" r="4" />
        <circle className="plan-stop" cx="180" cy="108" r="4" />
        <path className="plan-entry" d="M140 354H220M149 366H211" />
        <text className="plan-label" x="78" y="82">SEALS</text>
        <text className="plan-label" x="231" y="82">DAILY LIFE</text>
        <text className="plan-label" x="76" y="146">CITIES</text>
        <text className="plan-label" x="232" y="146">CRAFT</text>
        <text className="plan-label" x="76" y="210">ARCHAEOLOGY</text>
        <text className="plan-label" x="231" y="210">ARCHAEOLOGY</text>
        <text className="plan-label" x="76" y="274">ART &amp; ARCH.</text>
        <text className="plan-label" x="231" y="274">ART &amp; ARCH.</text>
        <text className="plan-entrance-label" x="180" y="386" textAnchor="middle">ENTRY</text>
      </svg>
      <figcaption>
        <span>ONE CONTINUOUS VISIT</span>
        <span>6 GALLERIES · 2 WAYS TO EXPLORE</span>
      </figcaption>
    </figure>
  );
}

function ModeOption({
  mode,
  onClick,
}: {
  mode: "walk" | "collection";
  onClick: () => void;
}) {
  const isWalk = mode === "walk";
  return (
    <button
      type="button"
      className={`mode-option ${isWalk ? "mode-option-walk" : "mode-option-collection"}`}
      onClick={onClick}
      aria-label={isWalk ? "Enter the 3D museum walkthrough" : "Open the 2D digital collection"}
    >
      <span className="mode-option-number" aria-hidden="true">
        {isWalk ? "01" : "02"}
      </span>
      <span className="mode-option-copy">
        <span className="mode-option-kicker">
          {isWalk ? "THE WALK-THROUGH" : "THE OBJECT ARCHIVE"}
        </span>
        <strong>{isWalk ? "Walk the museum" : "Explore the collection"}</strong>
        <span className="mode-option-description">
          {isWalk
            ? "Move through six galleries and meet selected objects in place."
            : "Browse objects, evidence and curatorial notes at your own pace."}
        </span>
        <span className="mode-option-action">
          {isWalk ? "ENTER THE 3D MUSEUM" : "OPEN THE 2D GALLERY"}
        </span>
      </span>
      <span className="mode-option-symbol" aria-hidden="true">
        {isWalk ? (
          <svg viewBox="0 0 56 56" fill="none">
            <path d="M8 47V22L28 9l20 13v25M17 47V27h22v20M23 47V34h10v13" />
            <path d="M4 22 28 6l24 16M12 18v-7h8v2" />
          </svg>
        ) : (
          <svg viewBox="0 0 56 56" fill="none">
            <path d="M9 10.5h30a6 6 0 0 1 6 6v30H15a6 6 0 0 1-6-6v-30Z" />
            <path d="M15 10.5v30a6 6 0 0 0 6 6M19 20h17M19 26h17M19 32h12M19 38h9" />
            <path d="M45 18h3a4 4 0 0 1 4 4v24H21" />
          </svg>
        )}
      </span>
      <span className="mode-option-arrow" aria-hidden="true">↗</span>
    </button>
  );
}

export default function ModeSelectionScreen({ onOpen3D, onOpen2D }: Props) {
  return (
    <div className="mode-screen mode-editorial">
      <header className="mode-masthead">
        <div className="mode-brand">
          <span className="mode-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 42 42" fill="none">
              <path d="M7 7h28v28H7zM12 13h18M12 19h12M12 25h18M12 31h9" />
              <path d="M29 18v8M26 21h6" />
            </svg>
          </span>
          <span className="mode-brand-copy">
            <strong>HARAPPAN CIVILIZATION MUSEUM</strong>
            <small>DIGITAL COLLECTION · SOUTH ASIA</small>
          </span>
        </div>
        <div className="mode-masthead-meta">
          <span>THE INDUS WORLD</span>
          <strong>c. 3300–1300 BCE</strong>
        </div>
      </header>

      <main>
        <section className="mode-hero-layout" aria-labelledby="museum-title">
          <div className="mode-hero-copy">
            <p className="mode-hero-kicker">
              <i aria-hidden="true" /> A MUSEUM OF THE INDUS CITIES
            </p>
            <h1 id="museum-title">
              <span>Harappan</span>
              <em>Civilization</em>
              <span>Museum</span>
            </h1>
            <p className="mode-hero-description">
              Explore the cities, objects and ideas of the Harappan world—from
              carefully planned streets to the things people made and carried.
            </p>
            <div className="mode-hero-credit">
              <span>INDUS VALLEY</span>
              <i aria-hidden="true" />
              <span>SOUTH ASIA</span>
              <i aria-hidden="true" />
              <span>BRONZE AGE</span>
            </div>
          </div>
          <MuseumPlan />
        </section>

        <section className="mode-choice" aria-labelledby="visit-heading">
          <div className="mode-choice-heading">
            <div>
              <span className="mode-section-label">CHOOSE YOUR VISIT</span>
              <h2 id="visit-heading">One museum. Two ways in.</h2>
            </div>
            <p>Move between the walk-through and collection at any time.</p>
          </div>
          <div className="mode-options">
            <ModeOption mode="walk" onClick={onOpen3D} />
            <ModeOption mode="collection" onClick={onOpen2D} />
          </div>
        </section>
      </main>

      <footer className="mode-entry-footer">
        <span>AN INTERPRETIVE LEARNING EXPERIENCE</span>
        <p>Evidence, attribution and uncertainty are noted throughout the collection.</p>
        <span>HCM · 01 / 02</span>
      </footer>
    </div>
  );
}
