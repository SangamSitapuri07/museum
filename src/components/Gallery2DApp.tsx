import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY_ITEMS, GALLERY_SECTIONS, type GalleryItem } from "../data";
import { getImageCredit, MUSEUM_IMAGES } from "../imageCredits";
import { useGalleryStore } from "../store";
import ImageCard from "./ImageCard";
import ImageLightbox from "./ImageLightbox";
import Timeline2D from "./Timeline2D";
import SharedMap2D from "./SharedMap2D";
import DriveModelLibrary from "./DriveModelLibrary";

interface Props {
  initialView: "map" | "collection";
  onOpen3D: () => void;
  onBackToModes: () => void;
}

const artTabs = [
  { id: "sculpture", label: "Sculpture" },
  { id: "seals-art", label: "Seal art" },
  { id: "pottery-art", label: "Pottery" },
  { id: "jewellery", label: "Jewellery" },
  { id: "architecture", label: "Architecture" },
  { id: "planning", label: "City planning" },
];

function GalleryHero({
  onOpen,
  onNavigate,
  items,
}: {
  onOpen: (item: GalleryItem, index: number) => void;
  onNavigate: (section: string) => void;
  items: GalleryItem[];
}) {
  const [failed, setFailed] = useState(false);
  const heroCredit = getImageCredit(MUSEUM_IMAGES.hero);
  const featured = items.slice(0, 3);
  return (
    <>
      <section className="gallery-hero">
        <div className="gallery-hero-image">
          {!failed && (
            <img
              src={MUSEUM_IMAGES.hero}
              alt="Panoramic view across excavated brick buildings at Mohenjo-daro"
              onError={() => setFailed(true)}
            />
          )}
          {failed && (
            <div className="hero-archive-mark">
              <span>MOHENJO-DARO</span>
              <i>◈</i>
              <small>THE INDUS WORLD</small>
            </div>
          )}
          <div className="hero-image-shade" />
          <div className="hero-image-caption">
            <span>
              {failed
                ? "MOHENJO-DARO · ARCHIVE IMAGE UNAVAILABLE"
                : `MOHENJO-DARO · ${heroCredit?.creator ?? "FIELD ARCHIVE"}`}
            </span>
            {!failed && heroCredit && (
              <span className="hero-image-credit-actions">
                {heroCredit.sourceUrl && (
                  <a href={heroCredit.sourceUrl} target="_blank" rel="noreferrer">
                    SOURCE ↗
                  </a>
                )}
                {heroCredit.licenseUrl && (
                  <a href={heroCredit.licenseUrl} target="_blank" rel="noreferrer">
                    {heroCredit.license}
                  </a>
                )}
              </span>
            )}
          </div>
        </div>
        <div className="gallery-hero-copy">
          <p className="eyebrow">
            <span className="live-dot" /> THE INDUS CIVILIZATION · c. 3300–1300
            BCE
          </p>
          <h1>
            A world of
            <br />
            <em>remarkable cities.</em>
          </h1>
          <p>
            Explore the objects, ideas and built environments of the Harappan
            world. Every label separates what archaeology shows from what
            remains a question.
          </p>
          <button
            className="text-link"
            onClick={() => {
              const el = document.getElementById("collection-start");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            START EXPLORING <span>↓</span>
          </button>
          <div className="hero-metrics">
            <div>
              <b>6</b>
              <span>COLLECTIONS</span>
            </div>
            <i />
            <div>
              <b>12</b>
              <span>FEATURED OBJECTS</span>
            </div>
            <i />
            <div>
              <b>2,000</b>
              <span>YEARS OF URBAN TRADITION</span>
            </div>
          </div>
        </div>
        <div className="hero-coordinate">
          27°19′N <span>·</span> 68°08′E
        </div>
      </section>
      <section className="featured-block" id="collection-start">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BEGIN WITH A CLOSER LOOK</p>
            <h2>Curator’s selection</h2>
          </div>
          <span>
            01 <i>/</i> 06
          </span>
        </div>
        <div className="cards-grid featured-grid">
          {featured.map((entry, index) => (
            <ImageCard
              key={entry.id}
              item={entry}
              compact
              onClick={() => onOpen(entry, index)}
            />
          ))}
        </div>
      </section>
      <section className="home-collection-grid">
        {GALLERY_SECTIONS.map((section, index) => {
          const first = items.find((entry) => entry.section === section.id);
          return (
            <button
              className="collection-tile"
              key={section.id}
              onClick={() => onNavigate(section.id)}
            >
              <span className="tile-number">0{index + 1}</span>
              <span className="tile-icon">{section.icon}</span>
              <h3>{section.label}</h3>
              <p>{section.intro}</p>
              <span className="tile-open">
                EXPLORE <b>↗</b>
              </span>
              {first && (
                <span className="tile-image-label">
                  {first.period?.split(",")[0] || "COLLECTION"}
                </span>
              )}
            </button>
          );
        })}
      </section>
      <section className="research-note">
        <span className="research-note-mark">✳</span>
        <div>
          <p className="eyebrow">A NOTE ON EVIDENCE</p>
          <h2>Known, inferred, debated.</h2>
          <p>
            The Indus script remains undeciphered. Many familiar artifact names
            are modern. Where archaeologists disagree—or the evidence is
            silent—we say so.
          </p>
        </div>
        <span className="research-note-index">
          FIELD
          <br />
          NOTE 01
        </span>
      </section>
    </>
  );
}

function SectionHeader({
  section,
  count,
}: {
  section: (typeof GALLERY_SECTIONS)[number];
  count: number;
}) {
  return (
    <div className="section-hero-heading">
      <div className="section-glyph">{section.icon}</div>
      <div>
        <p className="eyebrow">
          COLLECTION · {String(count).padStart(2, "0")} OBJECTS
        </p>
        <h1>{section.label}</h1>
        <p>{section.intro}</p>
      </div>
    </div>
  );
}

export default function Gallery2DApp({
  initialView,
  onOpen3D,
  onBackToModes,
}: Props) {
  const [view, setView] = useState<"map" | "collection" | "models">(initialView);
  const activeSection = useGalleryStore((state) => state.activeSection);
  const searchQuery = useGalleryStore((state) => state.searchQuery);
  const setSearchQuery = useGalleryStore((state) => state.setSearchQuery);
  const setActiveSection = useGalleryStore((state) => state.setActiveSection);
  const artSubSection = useGalleryStore((state) => state.artSubSection);
  const setArtSubSection = useGalleryStore((state) => state.setArtSubSection);
  const openLightbox = useGalleryStore((state) => state.openLightbox);
  const activeLightbox = useGalleryStore((state) => state.activeLightbox);
  const lightboxIndex = useGalleryStore((state) => state.lightboxIndex);
  const closeLightbox = useGalleryStore((state) => state.closeLightbox);
  const setLightboxIndex = useGalleryStore((state) => state.setLightboxIndex);
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.current?.focus();
      }
      if (
        event.key === "Escape" &&
        document.activeElement === searchInput.current
      ) {
        searchInput.current?.blur();
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, [setSearchQuery]);

  const query = searchQuery.trim().toLowerCase();
  const allMatched = useMemo(
    () =>
      GALLERY_ITEMS.filter((entry) => {
        if (!query) return true;
        const searchable = [
          entry.title,
          entry.description,
          entry.period,
          entry.material,
          entry.location,
          entry.tags.join(" "),
          entry.significance,
          entry.uncertainties,
        ]
          .join(" ")
          .toLowerCase();
        return searchable.includes(query);
      }),
    [query],
  );
  const visibleItems = useMemo(() => {
    if (query)
      return activeSection === "home" || activeSection === "timeline"
        ? allMatched
        : allMatched.filter(
            (entry) =>
              entry.section === activeSection &&
              (activeSection !== "art-architecture" ||
                !entry.subSection ||
                entry.subSection === artSubSection),
          );
    if (activeSection === "home") return GALLERY_ITEMS.slice(0, 8);
    if (activeSection === "timeline") return [];
    return GALLERY_ITEMS.filter(
      (entry) =>
        entry.section === activeSection &&
        (activeSection !== "art-architecture" ||
          !entry.subSection ||
          entry.subSection === artSubSection),
    );
  }, [activeSection, allMatched, artSubSection, query]);

  const navigate = (section: string) => {
    setActiveSection(section);
    setMobileNavOpen(false);
    document
      .querySelector(".gallery-main")
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };
  const showLightbox = (
    item: GalleryItem,
    index: number,
    collection: GalleryItem[],
  ) => {
    setLightboxItems(collection);
    openLightbox(item, index);
  };

  const currentSection = GALLERY_SECTIONS.find(
    (entry) => entry.id === activeSection,
  );
  const hasSearch = Boolean(query);

  if (view === "map")
    return (
      <SharedMap2D
        onOpen3D={onOpen3D}
        onOpenCollection={() => setView("collection")}
        onBackToModes={onBackToModes}
      />
    );

  if (view === "models")
    return (
      <DriveModelLibrary
        onBack={() => setView("collection")}
        onOpen3D={onOpen3D}
        onBackToModes={onBackToModes}
      />
    );

  return (
    <div className="gallery-app">
      <header className="gallery-topbar">
        <button
          className="gallery-brand"
          onClick={onBackToModes}
          aria-label="Back to mode selection"
        >
          <span className="brand-emblem">H</span>
          <span>
            <b>HARAPPAN</b>
            <small>CIVILIZATION MUSEUM</small>
          </span>
        </button>
        <div className="gallery-topbar-center">
          <span className="topbar-line" /> DIGITAL COLLECTION{" "}
          <span className="topbar-line" />
        </div>
        <div className="gallery-topbar-actions">
          <label className="gallery-search">
            <span>⌕</span>
            <input
              ref={searchInput}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search objects, places, materials…"
              aria-label="Search the collection"
            />
            <kbd>⌘ K</kbd>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </label>
          <button className="switch-map" onClick={() => setView("map")}>
            <span>⌖</span> SHARED MAP
          </button>
          <button className="switch-3d" onClick={onOpen3D}>
            <span className="switch-orbit">◌</span> ENTER 3D <b>↗</b>
          </button>
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label="Toggle gallery navigation"
          >
            ☰
          </button>
        </div>
      </header>
      <div className="gallery-layout">
        <aside
          className={`gallery-sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}
        >
          <div className="sidebar-label">
            EXPLORE THE MUSEUM <span>⌄</span>
          </div>
          <nav className="gallery-nav" aria-label="Gallery navigation">
            <button
              className={`nav-item ${activeSection === "home" ? "active" : ""}`}
              onClick={() => navigate("home")}
            >
              <span className="nav-icon">⌂</span>
              <span>Overview</span>
              <small>00</small>
            </button>
            <div className="sidebar-divider" />
            <p className="sidebar-label sidebar-label-small">COLLECTIONS</p>
            {GALLERY_SECTIONS.map((section, index) => (
              <button
                className={`nav-item ${activeSection === section.id ? "active" : ""}`}
                key={section.id}
                onClick={() => navigate(section.id)}
              >
                <span className="nav-icon">{section.icon}</span>
                <span>{section.label}</span>
                <small>{String(index + 1).padStart(2, "0")}</small>
              </button>
            ))}
            <div className="sidebar-divider" />
            <button
              className={`nav-item timeline-nav ${activeSection === "timeline" ? "active" : ""}`}
              onClick={() => navigate("timeline")}
            >
              <span className="nav-icon">◷</span>
              <span>Timeline</span>
              <small>07</small>
            </button>
            <div className="sidebar-divider" />
            <button
              className="nav-item model-archive-nav"
              onClick={() => {
                setView("models");
                setMobileNavOpen(false);
              }}
            >
              <span className="nav-icon">◇</span>
              <span>3D model archive</span>
              <small>22</small>
            </button>
          </nav>
          <div className="sidebar-bottom">
            <div className="sidebar-citation">
              <span>✳</span>
              <p>
                Evidence-led stories.
                <br />
                <b>Uncertainty made visible.</b>
              </p>
            </div>
            <button className="sidebar-back" onClick={onBackToModes}>
              <span>←</span> MODE SELECTION
            </button>
            <div className="sidebar-version">
              INDEPENDENT LEARNING EXPERIENCE <span>·</span> 01.01
            </div>
          </div>
        </aside>
        <main className="gallery-main">
          <AnimatePresence mode="wait">
            {activeSection === "home" && !hasSearch ? (
              <motion.div
                className="gallery-content home-content"
                key="home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="content-breadcrumb">
                  <span>THE ARCHIVE</span>
                  <b>/</b>
                  <span>OVERVIEW</span>
                </div>
                <GalleryHero
                  items={GALLERY_ITEMS}
                  onNavigate={navigate}
                  onOpen={(item, index) =>
                    showLightbox(item, index, GALLERY_ITEMS.slice(0, 8))
                  }
                />
                <div className="home-bottom-note">
                  <span>⇢</span> SELECT A COLLECTION TO CONTINUE YOUR VISIT{" "}
                  <span>⇠</span>
                </div>
              </motion.div>
            ) : activeSection === "timeline" && !hasSearch ? (
              <motion.div
                className="gallery-content timeline-content"
                key="timeline"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="content-breadcrumb">
                  <span>THE ARCHIVE</span>
                  <b>/</b>
                  <span>CHRONOLOGY</span>
                </div>
                <Timeline2D />
              </motion.div>
            ) : (
              <motion.div
                className="gallery-content section-content"
                key={`${activeSection}-${query}-${artSubSection}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="content-breadcrumb">
                  <span>THE ARCHIVE</span>
                  <b>/</b>
                  <span>
                    {hasSearch
                      ? "SEARCH RESULTS"
                      : currentSection?.label.toUpperCase()}
                  </span>
                </div>
                {hasSearch ? (
                  <div className="search-results-heading">
                    <p className="eyebrow">COLLECTION SEARCH</p>
                    <h1>
                      Results for <em>“{searchQuery}”</em>
                    </h1>
                    <p>
                      {visibleItems.length} object
                      {visibleItems.length === 1 ? "" : "s"} found across the
                      digital collection.
                    </p>
                  </div>
                ) : (
                  currentSection && (
                    <SectionHeader
                      section={currentSection}
                      count={visibleItems.length}
                    />
                  )
                )}
                {activeSection === "art-architecture" && !hasSearch && (
                  <div className="art-tabs">
                    {artTabs.map((tab) => (
                      <button
                        key={tab.id}
                        className={artSubSection === tab.id ? "active" : ""}
                        onClick={() => setArtSubSection(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                )}
                {visibleItems.length > 0 ? (
                  <div className="cards-grid section-grid">
                    {visibleItems.map((entry, index) => (
                      <ImageCard
                        key={entry.id}
                        item={entry}
                        onClick={() => showLightbox(entry, index, visibleItems)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-search">
                    <span>⌕</span>
                    <h2>No records found</h2>
                    <p>
                      Try a different object name, material, place or period.
                    </p>
                    <button onClick={() => setSearchQuery("")}>
                      CLEAR SEARCH
                    </button>
                  </div>
                )}
                <div className="section-accuracy-note">
                  <span>✳</span>
                  <p>
                    Archaeological evidence is fragmentary. Descriptions
                    distinguish observed features from scholarly interpretation
                    wherever possible.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <footer className="gallery-footer">
            <span>HARAPPAN CIVILIZATION MUSEUM</span>
            <span>
              c. 3300–1300 BCE <i>·</i> SOUTH ASIA
            </span>
            <button onClick={onBackToModes}>BACK TO EXPERIENCES ↗</button>
          </footer>
        </main>
      </div>
      <AnimatePresence>
        {activeLightbox && (
          <ImageLightbox
            key="lightbox"
            items={lightboxItems}
            index={lightboxIndex}
            onIndex={(index) => setLightboxIndex(index)}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
