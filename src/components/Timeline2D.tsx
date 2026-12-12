import { useState } from "react";
import { motion } from "framer-motion";
import { TIMELINE_EVENTS } from "../data";

export default function Timeline2D() {
  const [selected, setSelected] = useState<number | null>(3);
  return (
    <div className="timeline-outer">
      <div className="timeline-intro">
        <div>
          <p className="eyebrow">A LONG VIEW</p>
          <h2>Time, change & continuity</h2>
        </div>
        <p>
          Dates are approximate. Archaeological periods overlap and vary by
          region; this timeline is a guide, not a single straight story.
        </p>
      </div>
      <div
        className="timeline-scroll"
        aria-label="Scrollable Indus history timeline"
      >
        <div className="timeline-track" />
        <div className="timeline-events">
          {TIMELINE_EVENTS.map((event, index) => {
            const isActive = selected === index;
            const above = index % 2 === 0;
            return (
              <button
                className={`timeline-event ${above ? "above" : "below"} ${isActive ? "timeline-event-active" : ""}`}
                key={`${event.year}-${event.title}`}
                onClick={() => setSelected(isActive ? null : index)}
                onMouseEnter={() => setSelected(index)}
              >
                <span className={`timeline-dot timeline-${event.type}`} />
                <span className="timeline-stem" />
                <span className="timeline-year">{event.year}</span>
                <span className="timeline-title">{event.title}</span>
                {isActive && (
                  <motion.span
                    className="timeline-tooltip"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <small>{event.year}</small>
                    <b>{event.title}</b>
                    <span>{event.description}</span>
                  </motion.span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="timeline-legend">
        <span>
          <i className="legend-gold" /> Early & Mature Harappan
        </span>
        <span>
          <i className="legend-clay" /> Transition & regional change
        </span>
        <span>
          <i className="legend-blue" /> Archaeological record
        </span>
      </div>
      <div className="timeline-note">
        <span>NOTE</span>
        <p>
          The Mature Harappan urban phase is commonly dated to c. 2600–1900 BCE.
          Earlier and later regional traditions are diverse; “decline” should
          not be read as the sudden disappearance of people or culture.
        </p>
      </div>
    </div>
  );
}
