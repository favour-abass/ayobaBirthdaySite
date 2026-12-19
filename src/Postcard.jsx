import React, { useEffect, useRef, useState } from "react";
import photoBg from "./assets/images/photo-bg.jpg";
import children from "./assets/images/children.jpeg";
import postcardImg from "./assets/images/msg-card.jpg";
import { reasonsFor } from "./reasons";

/* ------------------------------------------------------------------
   DOODLES  (your downloaded PNGs, in  public/doodles/ )
   Each doodle is attached to one of the two cards (card: 1 = photo card,
   2 = quote card), like a sticker. Because it moves with the card, it can
   never drift away from it, whatever the screen size.

   m = position on phones, d = position on desktop (md and up)
   top/bottom/left/right are % of that card. Negative numbers hang OUTSIDE
   the card edge (so it overlaps the corner); positive numbers sit inside it.
   w = [phone, desktop] width as % of the card width
   rot = tilt in degrees
   layer: "front" sits on top of the card, "back" tucks behind it
   anim:  "float" | "wiggle" (optional)
   A file that doesn't exist yet is simply hidden.
   ------------------------------------------------------------------ */
const DOODLES = [
  // ---- photo card (top) ----
  {
    card: 1,
    file: "tape-1.png",
    centerX: true,
    w: [15, 27],
    rot: -4,
    layer: "front",
    m: { top: "-6%", left: "50%" },
    d: { top: "-7%", left: "50%" },
  },
  {
    card: 1,
    file: "bow-blue.png",
    w: [17, 23],
    rot: -14,
    layer: "front",
    anim: "float",
    m: { top: "-12%", left: "-4%" },
    d: { top: "-16%", left: "-9%" },
  },
  {
    card: 1,
    file: "scribble-burst.png",
    w: [11, 16],
    rot: 0,
    layer: "front",
    anim: "wiggle",
    m: { top: "-6%", right: "-2%" },
    d: { top: "-10%", right: "-7%" },
  },
  {
    card: 1,
    file: "heart.png",
    w: [11, 15],
    rot: 12,
    layer: "front",
    anim: "float",
    m: { top: "30%", right: "-4%" },
    d: { top: "30%", right: "-9%" },
  },
  {
    card: 1,
    file: "butterfly-blue.png",
    w: [14, 20],
    rot: -10,
    layer: "front",
    anim: "float",
    m: { bottom: "-8%", left: "-3%" },
    d: { bottom: "-12%", left: "-8%" },
  },
  {
    card: 1,
    file: "arrow-curly.png",
    w: [14, 19],
    rot: 0,
    layer: "front",
    hideOnMobile: true,
    m: { bottom: "-24%", right: "14%" },
    d: { bottom: "-24%", right: "14%" },
  },

  // ---- quote card (bottom) ----
  {
    card: 2,
    file: "paperclip.png",
    w: [7, 9],
    rot: -8,
    layer: "front",
    m: { top: "-5%", left: "10%" },
    d: { top: "-5%", left: "9%" },
  },
  {
    card: 2,
    file: "tape-2.png",
    w: [18, 23],
    rot: 40,
    layer: "front",
    m: { top: "-6%", right: "-5%" },
    d: { top: "-8%", right: "-7%" },
  },
  {
    card: 2,
    file: "music-notes.png",
    w: [11, 15],
    rot: 10,
    layer: "front",
    anim: "float",
    m: { top: "32%", right: "-4%" },
    d: { top: "32%", right: "-9%" },
  },
  {
    card: 2,
    file: "flower-blue.png",
    w: [19, 25],
    rot: -8,
    layer: "front",
    anim: "float",
    m: { bottom: "-10%", left: "-4%" },
    d: { bottom: "-14%", left: "-9%" },
  },
  {
    card: 2,
    file: "cake.png",
    w: [16, 20],
    rot: 8,
    layer: "front",
    anim: "wiggle",
    m: { bottom: "-10%", right: "-3%" },
    d: { bottom: "-13%", right: "-8%" },
  },
  {
    card: 2,
    file: "squiggle-gold.png",
    w: [20, 30],
    rot: 0,
    layer: "back",
    hideOnMobile: true,
    m: { top: "5%", left: "-14%" },
    d: { top: "5%", left: "-16%" },
  },
];

/* ------------------------------------------------------------------
   BACKGROUND ICONS  (small gold line icons scattered in the background)
   icon: key of ICONS below      size: px
   color: any css colour         o: opacity (0 to 1)
   Positions are % of the section. Add, remove or move as you like.
   ------------------------------------------------------------------ */
const GOLD = "#d4a017";
const PALE = "#f2c14e";
const BG_ICONS = [
  {
    icon: "envelope",
    top: "2%",
    left: "42%",
    size: 30,
    rot: -8,
    color: GOLD,
    o: 0.35,
  },
  {
    icon: "heart",
    top: "5%",
    left: "20%",
    size: 22,
    rot: -14,
    color: PALE,
    o: 0.3,
  },
  {
    icon: "balloon",
    top: "6%",
    left: "72%",
    size: 34,
    rot: 10,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "gift",
    top: "22%",
    left: "3%",
    size: 30,
    rot: -10,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "camera",
    top: "19%",
    left: "92%",
    size: 30,
    rot: 8,
    color: PALE,
    o: 0.28,
    hideOnMobile: true,
  },
  {
    icon: "flower",
    top: "34%",
    left: "90%",
    size: 28,
    rot: 0,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "envelope",
    top: "50%",
    left: "3%",
    size: 28,
    rot: 12,
    color: PALE,
    o: 0.25,
    hideOnMobile: true,
  },
  {
    icon: "bow",
    top: "48%",
    left: "50%",
    size: 26,
    rot: 0,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "note",
    top: "52%",
    left: "94%",
    size: 26,
    rot: 8,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "balloon",
    top: "74%",
    left: "92%",
    size: 30,
    rot: -8,
    color: PALE,
    o: 0.28,
    hideOnMobile: true,
  },
  {
    icon: "heart",
    top: "80%",
    left: "30%",
    size: 20,
    rot: 10,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "gift",
    top: "92%",
    left: "14%",
    size: 30,
    rot: 8,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "camera",
    top: "95%",
    left: "62%",
    size: 30,
    rot: -6,
    color: PALE,
    o: 0.28,
  },
  {
    icon: "flower",
    top: "88%",
    left: "84%",
    size: 24,
    rot: 0,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
];

const ICONS = {
  heart: (
    <path d="M12 21s-7-4.6-9.3-9.1C1.2 8.8 3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.6 0 5.4 3.8 3.9 6.9C19 16.4 12 21 12 21z" />
  ),
  balloon: (
    <>
      <ellipse cx="12" cy="9" rx="6" ry="7.5" />
      <path d="M12 16.5l-1.5 2h3z" />
      <path d="M12 18.5c-1 1.2 1 2.2 0 3.5" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="10" width="16" height="10" rx="1" />
      <rect x="3" y="7" width="18" height="3" rx="1" />
      <path d="M12 7v13" />
      <path d="M12 7c-2-4-6-3-5 0 .5 1.3 3 1 5 0zM12 7c2-4 6-3 5 0-.5 1.3-3 1-5 0z" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <circle cx="12" cy="13.5" r="3.5" />
      <path d="M8 7l1.5-2.5h5L16 7" />
    </>
  ),
  envelope: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="12" cy="6" r="3.2" />
      <circle cx="17.7" cy="10.1" r="3.2" />
      <circle cx="15.5" cy="16.9" r="3.2" />
      <circle cx="8.5" cy="16.9" r="3.2" />
      <circle cx="6.3" cy="10.1" r="3.2" />
    </>
  ),
  note: (
    <>
      <path d="M9 18V5l11-2v13" />
      <ellipse cx="6.5" cy="18" rx="2.5" ry="2" />
      <ellipse cx="17.5" cy="16" rx="2.5" ry="2" />
    </>
  ),
  bow: (
    <>
      <path d="M12 12c-3-4-8-5-8-1.5S9 15 12 12z" />
      <path d="M12 12c3-4 8-5 8-1.5S15 15 12 12z" />
      <path d="M12 12l-3 7M12 12l3 7" />
    </>
  ),
};

// turns { top, left } objects into the CSS variables used by .pos below
const posVars = (m, d) => ({
  "--t": m.top,
  "--b": m.bottom,
  "--l": m.left,
  "--r": m.right,
  "--md-t": d.top,
  "--md-b": d.bottom,
  "--md-l": d.left,
  "--md-r": d.right,
});

function Postcard() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [missing, setMissing] = useState([]); // doodle files that failed to load
  const [scale, setScale] = useState(1);

  // On desktop, shrink the whole section just enough that it fits the screen height,
  // so the viewer sees both cards at once. Phones are never scaled.
  useEffect(() => {
    const NATURAL_HEIGHT = 704; // px height of the section at full size
    const update = () => {
      if (window.innerWidth < 768) return setScale(1);
      // px width of the section at full size: with the side notes on big screens it's wider
      const NATURAL_WIDTH = window.innerWidth >= 1024 ? 1120 : 640;
      const s = Math.min(
        1,
        window.innerHeight / NATURAL_HEIGHT,
        window.innerWidth / NATURAL_WIDTH,
      );
      setScale(Math.max(0.4, s));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Everything pops in once, when the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Doodles attached to one card (they overlap its corners and edges, sticker style)
  const renderDoodles = (card) =>
    DOODLES.filter((d) => d.card === card && !missing.includes(d.file)).map(
      (d, i) => (
        <div
          key={d.file}
          aria-hidden="true"
          className={`pos absolute pointer-events-none ${
            d.centerX ? "-translate-x-1/2" : ""
          } ${d.hideOnMobile ? "hidden md:block" : ""}`}
          style={{
            ...posVars(d.m, d.d || d.m),
            zIndex: d.layer === "front" ? 20 : -1,
          }}
        >
          <img
            src={`/doodles/${d.file}`}
            alt=""
            draggable="false"
            loading="lazy"
            onError={() => setMissing((prev) => [...prev, d.file])}
            className={`doodle ${visible ? "doodle-in" : ""} ${
              d.anim ? `doodle-${d.anim}` : ""
            }`}
            style={{
              "--w-sm": d.w[0],
              "--w-md": d.w[1],
              "--rot": `${d.rot || 0}deg`,
              transitionDelay: `${(i + (card - 1) * 6) * 90}ms`,
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          />
        </div>
      ),
    );

  /* ------------------------------------------------------------------
     SIDE NOTES  (things 1 to 6, from reasons.js)
     On big screens they sit at the left and right of each card.
     On phones and tablets they sit under the card instead.
     NOTE_GROUPS says which note goes where (0 = the first of the six).
     ------------------------------------------------------------------ */
  const notes = reasonsFor("postcard");
  const NOTE_GROUPS = {
    1: { left: [0], right: [1, 2] },
    2: { left: [3, 4], right: [5] },
  };
  const renderNotes = (card) => {
    const column = (side, indexes) => (
      <div
        key={side}
        className={`mt-5 flex flex-col gap-4 lg:absolute lg:top-1/2 lg:mt-0 lg:w-[62cqw] lg:-translate-y-1/2 ${
          side === "left"
            ? "lg:right-[calc(100%+11cqw)]"
            : "lg:left-[calc(100%+11cqw)]"
        }`}
      >
        {indexes.map((k) => {
          const r = notes[k];
          if (!r) return null;
          const delay = 500 + k * 140;
          return (
            <div
              key={r.n}
              className="relative rounded-md bg-[#fffaf0] px-[max(0.9rem,3.4cqw)] py-[max(0.7rem,2.6cqw)] text-center text-[#172343] shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
              style={{
                rotate: `${k % 2 ? 1.6 : -1.6}deg`,
                opacity: visible ? 1 : 0,
                translate: visible
                  ? "0 0"
                  : `${side === "left" ? -28 : 28}px 0`,
                transition: `opacity 700ms ease-out ${delay}ms, translate 800ms cubic-bezier(.2,.8,.3,1) ${delay}ms`,
              }}
            >
              <span className="absolute -left-2 -top-3 grid h-7 w-7 place-items-center rounded-full bg-linear-to-br from-[#f2c14e] to-[#b8860b] font-sans text-[13px] font-bold text-[#080f2b] shadow">
                {r.n}
              </span>
              <p className="text-[max(1.2rem,5.4cqw)] leading-[1.15]">
                {r.title}
              </p>
              {r.note && (
                <p className="mt-1 font-sans text-[max(0.78rem,3.1cqw)] leading-snug text-[#172343]/75">
                  {r.note}
                </p>
              )}
            </div>
          );
        })}
      </div>
    );
    const g = NOTE_GROUPS[card];
    return (
      <>
        {column("left", g.left)}
        {column("right", g.right)}
      </>
    );
  };

  return (
    // overflow-x-clip stops items hanging off the edge from causing sideways scroll on phones
    <div className="overflow-x-clip">
      <style>{`
        @keyframes doodle-float {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -8px; }
        }
        @keyframes doodle-wiggle {
          0%, 100% { rotate: calc(var(--rot) - 6deg); }
          50%      { rotate: calc(var(--rot) + 6deg); }
        }
        @keyframes bg-drift {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -12px; }
        }

        .pos { top: var(--t); bottom: var(--b); left: var(--l); right: var(--r); }
        @media (min-width: 768px) {
          .pos { top: var(--md-t); bottom: var(--md-b); left: var(--md-l); right: var(--md-r); }
        }

        .doodle {
          display: block;
          width: calc(var(--w-sm) * 1cqw);
          height: auto;
          max-width: none;
          rotate: var(--rot);
          opacity: 0;
          scale: 0.5;
          transition: opacity 500ms ease-out, scale 600ms cubic-bezier(.34,1.56,.64,1);
          user-select: none;
        }
        .doodle-in     { opacity: 1; scale: 1; }
        .doodle-float  { animation: doodle-float 5s ease-in-out infinite; }
        .doodle-wiggle { animation: doodle-wiggle 3s ease-in-out infinite; }
        @media (min-width: 768px) {
          .doodle { width: calc(var(--w-md) * 1cqw); }
        }

        .bg-icon {
          opacity: 0;
          transition: opacity 1200ms ease-out;
          animation: bg-drift 8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .doodle { transition: none; opacity: 1; scale: 1; }
          .doodle-float, .doodle-wiggle, .bg-icon { animation: none; transition: none; }
        }
      `}</style>

      <div
        ref={ref}
        style={{ "--s": scale }}
        className="relative mx-auto w-full max-w-md px-5 py-10 md:max-w-[calc(40rem*var(--s))] md:py-[calc(3.5rem*var(--s))]"
      >
        {/* Background icons */}
        {BG_ICONS.map((b, i) => (
          <svg
            key={i}
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`bg-icon absolute pointer-events-none ${
              b.hideOnMobile ? "hidden md:block" : ""
            }`}
            style={{
              top: b.top,
              left: b.left,
              width: `calc(${b.size}px * var(--s, 1))`,
              height: `calc(${b.size}px * var(--s, 1))`,
              color: b.color,
              rotate: `${b.rot}deg`,
              zIndex: 0,
              opacity: visible ? b.o : 0,
              animationDelay: `${(i % 6) * 0.9}s`,
              transitionDelay: `${i * 70}ms`,
            }}
          >
            {ICONS[b.icon]}
          </svg>
        ))}

        {/* Your cards (more space between them), each with its notes beside it */}
        <div className="relative z-10 grid grid-cols-1 gap-y-12 py-3 md:gap-y-[calc(4rem*var(--s))] md:py-[calc(0.75rem*var(--s))]">
          <div className="relative w-full max-w-md mx-auto md:max-w-[calc(28rem*var(--s))] @container">
            <div className="relative">
              {renderDoodles(1)}
              <img
                className="w-lg"
                loading="eager"
                src={photoBg}
                alt="childhood image of the couple"
              />
              <img
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/5"
                loading="eager"
                src={children}
                alt="background image"
              />
            </div>
            {renderNotes(1)}
          </div>

          {/* [container-type:inline-size] lets the quote text and the notes size themselves from the card width (cqw) */}
          <div className="relative w-full max-w-md mx-auto md:max-w-[calc(28rem*var(--s))] @container">
            <div className="relative">
              {renderDoodles(2)}
              <img
                className=""
                loading="eager"
                src={postcardImg}
                alt="postcard"
              />
              <p className="absolute left-[28.6%] top-[15.9%] w-2/5 -rotate-6 text-[8cqw] leading-[1.11] primaryAccent-text">
                always find time for the things that make you feel happy to be
                alive
              </p>
            </div>
            {renderNotes(2)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Postcard;
