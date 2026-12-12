import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { TicketData, VisitorType } from "../store";

const visitorTypes: {
  type: VisitorType;
  label: string;
  note: string;
  icon: string;
}[] = [
  { type: "adult", label: "Adult", note: "General entry", icon: "◉" },
  { type: "student", label: "Student", note: "With student ID", icon: "✦" },
  { type: "child", label: "Child", note: "Under 12", icon: "⌂" },
  { type: "senior", label: "Senior", note: "60 years+", icon: "◌" },
  {
    type: "researcher",
    label: "Researcher",
    note: "Academic visit",
    icon: "⌕",
  },
];

function makeTicket(
  name: string,
  visitorType: VisitorType,
  numberOfVisitors: number,
): TicketData {
  const year = new Date().getFullYear();
  const serial = Math.floor(10000 + Math.random() * 90000);
  const type = visitorTypes.find((entry) => entry.type === visitorType)!;
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `har-${Date.now()}`,
    visitorName: name.trim(),
    visitorType,
    visitorTypeLabel: type.label,
    numberOfVisitors,
    visitDate: new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    ticketNumber: `HAR-${year}-${serial}`,
    issuedAt: new Date().toISOString(),
    isFree: true,
  };
}

export function TicketCard({ ticket }: { ticket: TicketData }) {
  const bars = useMemo(
    () =>
      Array.from({ length: 27 }, (_, index) => ({
        x: index * 3,
        width: [1, 2, 1, 3, 1, 2, 2, 1, 3][index % 9],
      })),
    [],
  );
  return (
    <motion.div
      className="ticket-card"
      initial={{ y: 42, opacity: 0, rotateX: 8 }}
      animate={{ y: 0, opacity: 1, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 110, damping: 14 }}
    >
      <div className="ticket-watermark">HARAPPAN MUSEUM</div>
      <div className="ticket-left">
        <div className="ticket-emblem">H</div>
        <div className="ticket-vertical">INDUS VALLEY · SOUTH ASIA</div>
        <div className="ticket-left-rule" />
        <span className="ticket-left-date">c. 3300—1300 BCE</span>
      </div>
      <div className="ticket-main">
        <div className="ticket-small-title">HARAPPAN CIVILIZATION MUSEUM</div>
        <div className="ticket-pass-title">OFFICIAL VISITOR PASS</div>
        <div className="ticket-line" />
        <div className="ticket-admit">
          <span>ADMIT</span>
          <b>{String(ticket.numberOfVisitors).padStart(2, "0")}</b>
          <small>{ticket.numberOfVisitors === 1 ? "PERSON" : "PERSONS"}</small>
        </div>
        <div className="ticket-visitor-name">{ticket.visitorName}</div>
        <div className="ticket-meta-line">
          <span>{ticket.visitorTypeLabel} visitor</span>
          <i>·</i>
          <span>{ticket.visitDate}</span>
        </div>
        <div className="ticket-number">{ticket.ticketNumber}</div>
        <span className="ticket-free">COMPLIMENTARY ENTRY</span>
      </div>
      <div className="ticket-stub">
        <span className="stub-admit">ADMIT</span>
        <b>ONE</b>
        <svg
          className="ticket-barcode"
          viewBox="0 0 84 58"
          role="img"
          aria-label="Decorative barcode"
        >
          <rect width="84" height="58" fill="transparent" />
          {bars.map((bar, index) => (
            <rect
              key={index}
              x={bar.x}
              y="4"
              width={bar.width}
              height={index % 5 === 0 ? 46 : 39}
              fill="#34291c"
            />
          ))}
        </svg>
        <small>{ticket.ticketNumber.slice(-5)}</small>
      </div>
    </motion.div>
  );
}

export default function TicketPurchaseUI({
  onClose,
  onEnter,
}: {
  onClose: () => void;
  onEnter: (ticket: TicketData) => void;
}) {
  const [phase, setPhase] = useState<"form" | "issuing" | "ready">("form");
  const [name, setName] = useState("");
  const [visitorType, setVisitorType] = useState<VisitorType>("adult");
  const [count, setCount] = useState(1);
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const today = useMemo(
    () =>
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    [],
  );

  useEffect(() => {
    if (phase !== "issuing") return;
    const timer = window.setTimeout(() => setPhase("ready"), 1500);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    setTicket(makeTicket(name, visitorType, count));
    setPhase("issuing");
  };

  return (
    <motion.div
      className="ticket-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && phase !== "issuing")
          onClose();
      }}
    >
      <motion.section
        className="ticket-dialog"
        initial={{ y: 20, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.24 }}
      >
        <button
          className="ticket-close"
          onClick={onClose}
          aria-label="Close ticket window"
        >
          ×
        </button>
        <div className="ticket-dialog-header">
          <div className="ticket-dialog-mark">H</div>
          <div>
            <p className="eyebrow">HARAPPAN CIVILIZATION MUSEUM</p>
            <h2>
              {phase === "ready"
                ? "Your pass is ready."
                : phase === "issuing"
                  ? "A moment, please."
                  : "A welcome from the past."}
            </h2>
            <p>
              Official visitor pass <span>·</span> complimentary entry
            </p>
          </div>
        </div>
        <div className="ticket-dialog-rule" />
        <AnimatePresence mode="wait">
          {phase === "form" && (
            <motion.form
              className="ticket-form"
              key="form"
              onSubmit={submit}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
            >
              <label className="form-label" htmlFor="visitor-name">
                Your name <span>*</span>
              </label>
              <input
                id="visitor-name"
                className="ticket-name-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter the name for your pass"
                maxLength={42}
                autoFocus
                required
              />
              <div className="ticket-form-row">
                <span className="form-label">I am visiting as…</span>
                <span className="form-note">ALL VISITORS WELCOME</span>
              </div>
              <div className="visitor-type-grid">
                {visitorTypes.map((option) => (
                  <button
                    type="button"
                    className={`visitor-type-card ${visitorType === option.type ? "selected" : ""}`}
                    key={option.type}
                    onClick={() => setVisitorType(option.type)}
                    aria-pressed={visitorType === option.type}
                  >
                    <span className="visitor-type-icon">{option.icon}</span>
                    <b>{option.label}</b>
                    <small>{option.note}</small>
                    <em>FREE</em>
                  </button>
                ))}
              </div>
              <div className="ticket-form-bottom">
                <div>
                  <span className="form-label">Number of visitors</span>
                  <div className="visitor-count">
                    <button
                      type="button"
                      onClick={() =>
                        setCount((value) => Math.max(1, value - 1))
                      }
                      aria-label="Remove one visitor"
                    >
                      −
                    </button>
                    <b>{count}</b>
                    <button
                      type="button"
                      onClick={() =>
                        setCount((value) => Math.min(10, value + 1))
                      }
                      aria-label="Add one visitor"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div>
                  <span className="form-label">Visit date</span>
                  <div className="ticket-date">
                    {today}
                    <span>↗</span>
                  </div>
                </div>
              </div>
              <div className="free-entry-notice">
                <span>✳</span>
                <div>
                  <b>Every ticket is complimentary.</b>
                  <small>
                    No payment, donation or booking fee is required.
                  </small>
                </div>
                <strong>FREE</strong>
              </div>
              <button
                className="ticket-submit"
                type="submit"
                disabled={!name.trim()}
              >
                GET MY FREE TICKET <span>→</span>
              </button>
              <p className="ticket-privacy">
                Your visitor details stay in this browser session and are not
                sent anywhere.
              </p>
            </motion.form>
          )}
          {phase === "issuing" && (
            <motion.div
              className="ticket-issuing"
              key="issuing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="ticket-printer-icon">▤</div>
              <h3>Preparing your visitor pass</h3>
              <p>Printing a small piece of history…</p>
              <div className="ticket-progress">
                <i />
              </div>
              <span>HARAPPAN CIVILIZATION MUSEUM</span>
            </motion.div>
          )}
          {phase === "ready" && ticket && (
            <motion.div
              className="ticket-ready"
              key="ready"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="ticket-ready-heading">
                <span>✳</span>
                <div>
                  <h3>Welcome, {ticket.visitorName}.</h3>
                  <p>Your complimentary museum pass is ready.</p>
                </div>
              </div>
              <div className="ticket-ready-card">
                <TicketCard ticket={ticket} />
              </div>
              <button className="ticket-submit" onClick={() => onEnter(ticket)}>
                ENTER THE MUSEUM <span>→</span>
              </button>
              <p className="ticket-privacy">
                Keep this pass with you as you explore. It is valid for this
                visit.
              </p>
              <div className="ticket-confetti" aria-hidden="true">
                {Array.from({ length: 20 }, (_, index) => (
                  <i
                    key={index}
                    style={
                      {
                        "--i": index,
                        "--left": `${index * 5}%`,
                        "--delay": `${index * 0.035}s`,
                        "--angle": `${index * 17}deg`,
                        "--hue": `${index * 31}deg`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </motion.div>
  );
}
