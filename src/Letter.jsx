import React, { useEffect, useRef, useState } from "react";
import envelope from "./assets/images/envelope.png";
import polaroidStrip from "./assets/images/polaroid-strip.png";
import paper from "./assets/images/paper.png";
import photo1 from "./assets/images/polaroid11.jpeg";
import photo2 from "./assets/images/polaroid12.jpeg";
import photo3 from "./assets/images/polaroid10.jpeg";
import photo4 from "./assets/images/polaroid9.jpeg";
import { reasonsFor, LETTER } from "./reasons";
import LetterPaper from "./LetterPaper";

// things 22 to 24 from reasons.js: the three notes next to the closed envelope
const notes = reasonsFor("letter");

// the four photos that go in the polaroid strip, top to bottom
const STRIP_PHOTOS = [photo1, photo2, photo3, photo4];

/* Measured from polaroid-strip.png: where the four photo windows are (in % of the strip).
   If you swap in a different strip image, these numbers must change. */
const STRIP_RATIO = "429 / 1522";
const STRIP_SLOTS = [
  { left: 23.08, top: 5.06, width: 59.67, height: 19.32 },
  { left: 23.08, top: 27.79, width: 59.67, height: 19.38 },
  { left: 23.08, top: 50.66, width: 59.67, height: 19.19 },
  { left: 23.08, top: 73.39, width: 59.67, height: 19.32 },
];

/* ------------------------------------------------------------------
  DOODLES
  m = position on phones, d = position on big screens (lg and up)
  top/bottom/left/right are % of the group; negative = hangs outside it.
  w = [phone, desktop] width as % of the group's width
  rot = tilt in degrees     anim: "float" | "wiggle" (optional)
   ------------------------------------------------------------------ */
const DOODLES_NOTES = [
  {
    file: "heart.png",
    w: [11, 8],
    rot: 12,
    anim: "float",
    m: { top: "-3%", right: "2%" },
    d: { top: "-3%", right: "10%" },
  },
  {
    file: "bow-blue.png",
    w: [15, 12],
    rot: -10,
    anim: "float",
    m: { top: "-3%", left: "42%" },
    d: { top: "-5%", left: "46%" },
  },
  {
    file: "scribble-burst.png",
    w: [11, 9],
    rot: 0,
    anim: "wiggle",
    m: { top: "10%", right: "-2%" },
    d: { top: "10%", right: "-3%" },
  },
  {
    file: "butterfly-blue.png",
    w: [13, 11],
    rot: -12,
    anim: "float",
    hideOnMobile: true,
    m: { top: "27%", left: "-3%" },
    d: { top: "26%", left: "-5%" },
  },
  {
    file: "music-notes.png",
    w: [11, 9],
    rot: 10,
    anim: "float",
    m: { top: "58%", right: "-2%" },
    d: { top: "58%", right: "-4%" },
  },
  {
    file: "flower-blue.png",
    w: [17, 14],
    rot: 8,
    anim: "float",
    m: { bottom: "-3%", right: "-2%" },
    d: { bottom: "-5%", right: "-4%" },
  },
  {
    file: "cake.png",
    w: [14, 11],
    rot: -6,
    anim: "wiggle",
    hideOnMobile: true,
    m: { bottom: "2%", left: "-4%" },
    d: { bottom: "3%", left: "-6%" },
  },
];

const DOODLES_STRIP = [
  {
    file: "bow-blue.png",
    w: [40, 40],
    rot: -12,
    anim: "float",
    m: { top: "-3%", left: "-22%" },
    d: { top: "-3%", left: "-24%" },
  },
  {
    file: "scribble-burst.png",
    w: [28, 28],
    rot: 0,
    anim: "wiggle",
    m: { top: "3%", right: "-18%" },
    d: { top: "3%", right: "-20%" },
  },
  {
    file: "butterfly-blue.png",
    w: [34, 34],
    rot: 10,
    anim: "float",
    m: { top: "24%", right: "-26%" },
    d: { top: "24%", right: "-30%" },
  },
  {
    file: "heart.png",
    w: [26, 26],
    rot: 12,
    anim: "float",
    m: { top: "44%", left: "-20%" },
    d: { top: "44%", left: "-22%" },
  },
  {
    file: "music-notes.png",
    w: [30, 30],
    rot: -8,
    anim: "float",
    m: { top: "62%", right: "-24%" },
    d: { top: "62%", right: "-26%" },
  },
  {
    file: "cake.png",
    w: [32, 32],
    rot: -8,
    anim: "wiggle",
    m: { bottom: "8%", left: "-24%" },
    d: { bottom: "8%", left: "-26%" },
  },
  {
    file: "flower-blue.png",
    w: [44, 44],
    rot: 6,
    anim: "float",
    m: { bottom: "-3%", right: "-24%" },
    d: { bottom: "-3%", right: "-28%" },
  },
];

const DOODLES_LETTER = [
  {
    file: "tape-1.png",
    w: [16, 14],
    rot: -4,
    center: true,
    m: { top: "-2%", left: "50%" },
    d: { top: "-2%", left: "50%" },
  },
  {
    file: "kiss-mark.png",
    w: [12, 9],
    rot: 15,
    m: { top: "14%", right: "-3%" },
    d: { top: "14%", right: "-3%" },
  },
  {
    file: "love-letter.png",
    w: [15, 12],
    rot: -6,
    hideOnMobile: true,
    m: { bottom: "6%", left: "-6%" },
    d: { bottom: "6%", left: "-7%" },
  },
];

/* CLOSED ENVELOPE (stage 1). Layers, bottom to top:  paper (z-10)  ->  text (z-20)  ->  envelope (z-30).
   LETTER_WINDOW is the off-white paper's box, in % of the envelope image. Its top edge is where the
   paper peeks out above the envelope; its bottom is hidden behind the envelope's front, so the text
   just runs behind the envelope like a real letter. Nudge these numbers if the paper/text sit a bit off.
   CLICK_HERE is where the "Click here" label goes (also % of the envelope image). */
const LETTER_WINDOW = {
  left: "16.9%",
  top: "23.8%",
  width: "65.6%",
  height: "45%",
};
const CLICK_HERE = { left: "24%", top: "50.5%", width: "52%", height: "11%" };

/* OPENED LETTER (stage 2): paper.png is 736 x 1308. PAPER_TEXT is where the text goes on it
   (in % of the image): below the bow clip and inside the torn edges. */
const PAPER_RATIO = 736 / 1308;
const PAPER_TEXT = { left: "14%", top: "26%", width: "74%", height: "57%" };

// posts a doodle's CSS variables (positions on phones and on big screens)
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

/* ------------------------------------------------------------------
  BACKGROUND LINE ICONS  (thin gold and white outlines, like the other sections)
  Positions are % of the section. size = px, rot = tilt, o = opacity.
   ------------------------------------------------------------------ */
const GOLD = "#d4a017";
const PALE = "#f2c14e";
const WHITE = "#ffffff";
const BG_ICONS = [
  {
    icon: "balloons",
    top: "8%",
    left: "3%",
    size: 46,
    rot: -8,
    c: WHITE,
    o: 0.4,
  },
  {
    icon: "heart",
    top: "26%",
    left: "2.5%",
    size: 26,
    rot: 12,
    c: PALE,
    o: 0.4,
    hideOnMobile: true,
  },
  {
    icon: "giftburst",
    top: "78%",
    left: "3%",
    size: 50,
    rot: -6,
    c: WHITE,
    o: 0.4,
  },
  {
    icon: "note",
    top: "92%",
    left: "26%",
    size: 28,
    rot: 8,
    c: GOLD,
    o: 0.4,
    hideOnMobile: true,
  },
  {
    icon: "envelope",
    top: "5%",
    left: "30%",
    size: 34,
    rot: -6,
    c: GOLD,
    o: 0.4,
    hideOnMobile: true,
  },
  {
    icon: "bow",
    top: "6%",
    left: "60%",
    size: 34,
    rot: 6,
    c: PALE,
    o: 0.4,
    hideOnMobile: true,
  },

  {
    icon: "giftburst",
    top: "5%",
    right: "3%",
    size: 54,
    rot: 8,
    c: WHITE,
    o: 0.45,
  },
  {
    icon: "balloons",
    top: "36%",
    right: "2%",
    size: 50,
    rot: 8,
    c: WHITE,
    o: 0.4,
    hideOnMobile: true,
  },
  {
    icon: "heart",
    top: "58%",
    right: "4%",
    size: 30,
    rot: -10,
    c: WHITE,
    o: 0.45,
    hideOnMobile: true,
  },
  {
    icon: "balloons",
    top: "84%",
    right: "3%",
    size: 46,
    rot: -8,
    c: GOLD,
    o: 0.4,
  },
  {
    icon: "flower",
    top: "92%",
    right: "20%",
    size: 30,
    rot: 0,
    c: GOLD,
    o: 0.4,
    hideOnMobile: true,
  },
  {
    icon: "camera",
    top: "93%",
    left: "46%",
    size: 32,
    rot: -6,
    c: PALE,
    o: 0.35,
    hideOnMobile: true,
  },
];

const ICONS = {
  heart: (
    <path d="M12 21s-7-4.6-9.3-9.1C1.2 8.8 3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.6 0 5.4 3.8 3.9 6.9C19 16.4 12 21 12 21z" />
  ),
  envelope: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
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
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <circle cx="12" cy="13.5" r="3.5" />
      <path d="M8 7l1.5-2.5h5L16 7" />
    </>
  ),
  balloons: (
    <>
      <ellipse cx="9" cy="8" rx="4.5" ry="5.5" />
      <ellipse cx="16" cy="9.5" rx="4" ry="5" />
      <path d="M9 13.5l-1 1.5h2zM16 14.5l-1 1.4h2z" />
      <path d="M9 15c0 3 4 3 5 6M16 15.5c0 2.5-3 3.5-5 5.5" />
    </>
  ),
  giftburst: (
    <>
      <rect x="5" y="12" width="14" height="9" rx="1" />
      <rect x="4" y="9.5" width="16" height="2.5" rx="1" />
      <path d="M12 9.5V21" />
      <path d="M12 9.5c-1.6-3-4.5-2.4-3.8-.2.4 1 2.4.8 3.8.2zM12 9.5c1.6-3 4.5-2.4 3.8-.2-.4 1-2.4.8-3.8.2z" />
      <path d="M12 6V3M7 7L5.5 5M17 7l1.5-2" />
    </>
  ),
};

// keys that would scroll the page; blocked while the letter is locked
const SCROLL_KEYS = [
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
];

const Letter = () => {
  const sectionRef = useRef(null);
  const buttonRef = useRef(null);
  const [revealed, setRevealed] = useState(false); // the notes and doodles pop in
  const [locked, setLocked] = useState(false); // page scrolling is frozen
  const [phase, setPhase] = useState("closed"); // "closed" -> "opening" -> "open"
  const [show2, setShow2] = useState(false); // the opened letter fades in
  const [missing, setMissing] = useState([]); // doodle files that failed to load
  const [envRatio, setEnvRatio] = useState(1.5); // envelope image height / width (read once it loads)
  const opened = phase !== "closed";

  // 1) When this section scrolls into view, glide it into place and then lock the page.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || opened) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.3) return;
        io.disconnect();
        setRevealed(true);
        // very short screens (landscape phones) can't fit the section, so never lock them
        if (window.innerHeight < 560) return;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const t0 = performance.now();
        const settle = () => {
          const arrived = Math.abs(el.getBoundingClientRect().top) < 3;
          if (arrived) setLocked(true);
          else if (performance.now() - t0 > 1500) {
            el.scrollIntoView({ behavior: "instant", block: "start" });
            setLocked(true);
          } else raf = requestAnimationFrame(settle);
        };
        raf = requestAnimationFrame(settle);
      },
      { threshold: [0.3] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [opened]);

  // 2) While locked, the page can't be scrolled (mouse wheel, touch or keyboard).
  useEffect(() => {
    if (!locked || opened) return;
    const html = document.documentElement;
    const body = document.body;
    const before = {
      h: html.style.overflow,
      b: body.style.overflow,
      p: body.style.paddingRight,
    };
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`; // stops the page jumping sideways

    const stop = (e) => e.preventDefault();
    const stopKeys = (e) => {
      const onButton =
        e.target instanceof Element && e.target.closest("button");
      if (SCROLL_KEYS.includes(e.key) || (e.key === " " && !onButton))
        e.preventDefault();
    };
    window.addEventListener("wheel", stop, { passive: false });
    window.addEventListener("touchmove", stop, { passive: false });
    window.addEventListener("keydown", stopKeys);
    buttonRef.current?.focus({ preventScroll: true });

    return () => {
      html.style.overflow = before.h;
      body.style.overflow = before.b;
      body.style.paddingRight = before.p;
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", stopKeys);
    };
  }, [locked, opened]);

  // Click here: unlock, fade the envelope out and the full letter in
  const openLetter = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    requestAnimationFrame(() => requestAnimationFrame(() => setShow2(true)));
    setTimeout(() => setPhase("open"), 900);
  };

  // doodles stuck onto a group (notes / strip / letter); sizes are in cqw, so they scale with it
  const renderDoodles = (list, tag, on) =>
    list
      .filter((d) => !missing.includes(`${tag}-${d.file}`))
      .map((d, i) => (
        <div
          key={`${tag}-${d.file}`}
          aria-hidden="true"
          className={`lt-pos pointer-events-none absolute z-20 ${d.center ? "-translate-x-1/2" : ""} ${
            d.hideOnMobile ? "hidden lg:block" : ""
          }`}
          style={posVars(d.m, d.d)}
        >
          <img
            src={`/doodles/${d.file}`}
            alt=""
            draggable="false"
            onError={() => setMissing((p) => [...p, `${tag}-${d.file}`])}
            className={`lt-doodle ${on ? "lt-in" : ""} ${d.anim ? `lt-${d.anim}` : ""}`}
            style={{
              "--w-sm": d.w[0],
              "--w-md": d.w[1],
              "--rot": `${d.rot || 0}deg`,
              transitionDelay: `${500 + i * 90}ms`,
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          />
        </div>
      ));

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="primary-bg relative isolate min-h-svh overflow-hidden"
    >
      <style>{`
        @keyframes lt-float  { 0%,100% { translate: 0 0; } 50% { translate: 0 -8px; } }
        @keyframes lt-wiggle { 0%,100% { rotate: calc(var(--rot) - 6deg); } 50% { rotate: calc(var(--rot) + 6deg); } }
        @keyframes lt-drift  { 0%,100% { translate: 0 0; } 50% { translate: 0 -10px; } }
        @keyframes lt-pulse  { 0%,100% { scale: 1; } 50% { scale: 1.06; } }

        .lt-pos { top: var(--t); bottom: var(--b); left: var(--l); right: var(--r); }
        @media (min-width: 1024px) {
          .lt-pos { top: var(--md-t); bottom: var(--md-b); left: var(--md-l); right: var(--md-r); }
        }
        .lt-doodle {
          display: block; width: calc(var(--w-sm) * 1cqw); height: auto; max-width: none;
          rotate: var(--rot); opacity: 0; scale: 0.5;
          transition: opacity 500ms ease-out, scale 600ms cubic-bezier(.34,1.56,.64,1);
          user-select: none;
        }
        @media (min-width: 1024px) { .lt-doodle { width: calc(var(--w-md) * 1cqw); } }
        .lt-in     { opacity: 1; scale: 1; }
        .lt-float  { animation: lt-float 5s ease-in-out infinite; }
        .lt-wiggle { animation: lt-wiggle 3s ease-in-out infinite; }
        .lt-bg     { animation: lt-drift 8s ease-in-out infinite; }
        .lt-pulse  { animation: lt-pulse 2.4s ease-in-out infinite; }

        /* thin scrollbar inside a long letter */
        .lt-scroll { scrollbar-width: thin; scrollbar-color: #d4a017 transparent; }

        @media (prefers-reduced-motion: reduce) {
          .lt-float, .lt-wiggle, .lt-bg, .lt-pulse { animation: none; }
          .lt-doodle { transition: none; }
        }
      `}</style>

      {/* ---------- Background: thin gold and white line icons ---------- */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        {BG_ICONS.map((b, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`lt-bg absolute ${b.hideOnMobile ? "hidden lg:block" : ""}`}
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              width: b.size,
              height: b.size,
              color: b.c,
              opacity: b.o,
              rotate: `${b.rot}deg`,
              animationDelay: `${(i % 6) * 0.9}s`,
            }}
          >
            {ICONS[b.icon]}
          </svg>
        ))}
      </div>

      {/* ================= STAGE 1: the closed envelope + the three notes ================= */}
      {phase !== "open" && (
        <div
          className={`${phase === "opening" ? "absolute inset-0" : "relative"} flex min-h-svh items-center px-[5%] py-8`}
          style={{
            opacity: phase === "closed" ? 1 : 0,
            scale: phase === "closed" ? "1" : "0.96",
            pointerEvents: phase === "closed" ? "auto" : "none",
            transition: "opacity 700ms ease, scale 700ms ease",
          }}
        >
          <div className="mx-auto grid w-full max-w-336 grid-cols-1 items-center gap-y-8 lg:grid-cols-12 lg:gap-x-10">
            {/* the envelope. The picture itself is NOT a button any more: the button sits on top of
                the letter paper inside the envelope, and is clipped to the paper's visible white part.
                On big screens it's bigger and hangs off the bottom of the screen a little. */}
            <div className="lg:relative lg:col-span-6 lg:h-[calc(100svh-4rem)]">
              <div className="relative mx-auto block w-[min(76vw,34svh)] @container lg:absolute lg:left-1/2 lg:top-[2svh] lg:mx-0 lg:w-[min(100%,46rem,88svh)] lg:-translate-x-1/2">
                {/* envelope + button move together on hover (only when the letter itself is hovered) */}
                <div className="relative transition-transform duration-500 has-[button:hover]:-translate-y-1.5 has-[button:hover]:-rotate-1">
                  <img
                    src={envelope}
                    alt=""
                    className="block h-auto w-full"
                    style={{
                      filter:
                        "drop-shadow(0 0 22px rgba(212,160,23,0.38)) drop-shadow(0 18px 24px rgba(0,0,0,0.45))",
                    }}
                  />

                  {/* the button = the white part of the letter that shows above the envelope's front flap.
                      clip-path cuts off everything outside it, so no text can spill onto the envelope. */}
                  <button
                    ref={buttonRef}
                    type="button"
                    onClick={openLetter}
                    aria-label="Click here to open the letter"
                    className="group absolute cursor-pointer text-left text-[#172343] outline-none"
                    style={{
                      left: LETTER_WINDOW.left,
                      top: LETTER_WINDOW.top,
                      width: LETTER_WINDOW.width,
                      height: LETTER_WINDOW.height,
                      clipPath: LETTER_WINDOW.clip,
                    }}
                  >
                    {/* the start of the letter, starting at the top of the paper (it fades out at the bottom) */}
                    <span
                      className="absolute inset-x-[6%] top-[5%] block h-[52%] overflow-hidden"
                      style={{
                        maskImage:
                          "linear-gradient(to bottom, #000 62%, transparent 100%)",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, #000 62%, transparent 100%)",
                      }}
                    >
                      <span className="block text-[max(0.95rem,4.2cqw)] leading-none text-[#b8860b]">
                        {LETTER.greeting}
                      </span>
                      <span className="mt-[0.8cqw] block font-serif text-[max(0.55rem,2.05cqw)] leading-[1.45]">
                        {LETTER.paragraphs[0]}
                      </span>
                    </span>

                    {/* "Click here", on the white paper just under the preview */}
                    <span className="absolute left-[18%] top-[66%] flex h-[22%] w-[64%] items-center justify-center">
                      <span className="lt-pulse border-b-2 border-[#d4a017] pb-0.5 text-[max(1.2rem,5.4cqw)] leading-none text-[#172343] group-focus-visible:bg-[#f2c14e]/30">
                        Click here
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* the three notes (things 22 to 24) with doodles around them */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex w-full max-w-176 flex-col gap-4 @container lg:block lg:h-[min(78svh,40rem)]">
                {renderDoodles(DOODLES_NOTES, "notes", revealed)}

                {notes.map((r, i) => {
                  const spot = [
                    "lg:absolute lg:left-[1%] lg:top-[3%] lg:w-[52%]",
                    "lg:absolute lg:right-[1%] lg:top-[31%] lg:w-[48%]",
                    "lg:absolute lg:bottom-[1%] lg:left-[9%] lg:w-[62%]",
                  ][i];
                  const last = i === notes.length - 1;
                  return (
                    <div key={r.n} className={spot}>
                      <div
                        className="relative rounded-md bg-[#fffaf0] px-[max(0.9rem,3cqw)] py-[max(0.7rem,2.4cqw)] text-center text-[#172343] shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
                        style={{
                          rotate: `${[-2.4, 2.2, -1.4][i] ?? 0}deg`,
                          opacity: revealed ? 1 : 0,
                          translate: revealed ? "0 0" : "0 30px",
                          transition: `opacity 700ms ease-out ${300 + i * 200}ms, translate 800ms cubic-bezier(.2,.8,.3,1) ${300 + i * 200}ms`,
                        }}
                      >
                        <span className="absolute -left-2 -top-3 grid h-8 w-8 place-items-center rounded-full bg-linear-to-br from-[#f2c14e] to-[#b8860b] font-sans text-sm font-bold text-[#080f2b] shadow">
                          {r.n}
                        </span>
                        <p
                          className={
                            last
                              ? "text-[clamp(1.8rem,5.2cqw,3.2rem)] leading-none text-[#b8860b]"
                              : "text-[clamp(1.15rem,3cqw,1.9rem)] leading-[1.15]"
                          }
                        >
                          {r.title}
                        </p>
                        {r.note && (
                          <p className="mt-1.5 font-sans text-[clamp(0.78rem,1.9cqw,1rem)] leading-snug text-[#172343]/80">
                            {r.note}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 2: the full letter pulled out of the envelope + the polaroid strip ================= */}
      {opened && (
        <div
          className="relative flex min-h-svh items-center px-[5%] py-7"
          style={{
            opacity: show2 ? 1 : 0,
            translate: show2 ? "0 0" : "0 40px",
            scale: show2 ? "1" : "0.97",
            transition:
              "opacity 800ms ease 150ms, translate 900ms cubic-bezier(.2,.8,.3,1) 150ms, scale 900ms ease 150ms",
          }}
        >
          <div className="mx-auto grid w-full max-w-336 grid-cols-1 items-center gap-y-12 lg:grid-cols-12 lg:gap-x-10">
            {/* The letter. It's the same blue envelope, with the letter paper (the card's cream colour)
                pulled up out of it. The paper's bottom is notched to tuck into the envelope's flap.
                --e is the envelope's width; everything is sized from it, so it fits the screen height. */}
            <div className="lg:col-span-7">
              <LetterPaper>
                {renderDoodles(DOODLES_LETTER, "letter", show2)}
              </LetterPaper>
            </div>

            {/* the polaroid strip: four photos behind the frame, as tall as the screen (a little shorter) */}
            <div className="lg:col-span-5">
              <div
                className="relative mx-auto max-w-full @container"
                style={{
                  height: "calc(100svh - 3.5rem)",
                  width: "calc((100svh - 3.5rem) * 0.2819)", // 429 / 1522, the strip image's shape
                }}
              >
                {renderDoodles(DOODLES_STRIP, "strip", show2)}

                {STRIP_SLOTS.map((slot, i) => (
                  <img
                    key={i}
                    src={STRIP_PHOTOS[i]}
                    alt={`Memory ${i + 1}`}
                    className="absolute object-cover"
                    style={{
                      // a touch bigger than the window so the glitter frame tucks over the edges
                      left: `${slot.left - 1}%`,
                      top: `${slot.top - 0.4}%`,
                      width: `${slot.width + 2}%`,
                      height: `${slot.height + 0.8}%`,
                      opacity: show2 ? 1 : 0,
                      transition: `opacity 700ms ease ${600 + i * 250}ms`,
                    }}
                  />
                ))}
                <img
                  src={polaroidStrip}
                  alt=""
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                  style={{
                    filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.45))",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Letter;
