import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import img1 from "./assets/images/polaroid1.jpeg";
import img2 from "./assets/images/polaroid2.jpeg";
import img3 from "./assets/images/polaroid3.jpeg";
import img4 from "./assets/images/polaroid4.jpeg";
import img5 from "./assets/images/polaroid5.jpeg";
import img6 from "./assets/images/polaroid1.jpeg"; // placeholder until you have the 6th photo
import img7 from "./assets/images/polaroid1.jpeg"; // placeholder until you have the 7th photo
import img8 from "./assets/images/polaroid1.jpeg"; // placeholder until you have the 8th photo
import { reasonsFor } from "./reasons";

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

// things 7 to 14 from reasons.js, one caption per polaroid
const reasons = reasonsFor("polaroid");

// Each polaroid: its photo's alt text and its tilt.
const MEMORIES = [
  { alt: "Memory 1", r: "-6deg" },
  { alt: "Memory 2", r: "3deg" },
  { alt: "Memory 3", r: "-3deg" },
  { alt: "Memory 4", r: "5deg" },
  { alt: "Memory 5", r: "4deg" },
  { alt: "Memory 6", r: "-5deg" },
  { alt: "Memory 7", r: "3deg" },
  { alt: "Memory 8", r: "-4deg" },
];

/* ------------------------------------------------------------------
   BACKGROUND ICONS  (faint gold line icons around the section)
   Positions are % of the section. Use left OR right, and top.
   size = px, rot = tilt, o = opacity. Add, remove or move freely.
   hideOnMobile hides it on phones.
   ------------------------------------------------------------------ */
const GOLD = "#d4a017";
const PALE = "#f2c14e";
const BG_ICONS = [
  {
    icon: "camera",
    top: "6%",
    left: "5%",
    size: 40,
    rot: -10,
    color: GOLD,
    o: 0.35,
  },
  {
    icon: "heart",
    top: "18%",
    left: "13%",
    size: 26,
    rot: 12,
    color: PALE,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "polaroid",
    top: "38%",
    left: "3%",
    size: 42,
    rot: -8,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "note",
    top: "60%",
    left: "8%",
    size: 30,
    rot: 10,
    color: GOLD,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "balloon",
    top: "80%",
    left: "4%",
    size: 38,
    rot: -8,
    color: PALE,
    o: 0.3,
  },
  {
    icon: "envelope",
    top: "92%",
    left: "15%",
    size: 30,
    rot: 6,
    color: GOLD,
    o: 0.28,
    hideOnMobile: true,
  },

  {
    icon: "calendar",
    top: "7%",
    right: "6%",
    size: 40,
    rot: 8,
    color: GOLD,
    o: 0.33,
  },
  {
    icon: "gift",
    top: "24%",
    right: "3%",
    size: 34,
    rot: -8,
    color: PALE,
    o: 0.3,
    hideOnMobile: true,
  },
  {
    icon: "heart",
    top: "44%",
    right: "11%",
    size: 26,
    rot: -10,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "bow",
    top: "62%",
    right: "4%",
    size: 36,
    rot: 0,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "camera",
    top: "80%",
    right: "10%",
    size: 32,
    rot: 8,
    color: PALE,
    o: 0.28,
    hideOnMobile: true,
  },
  {
    icon: "flower",
    top: "92%",
    right: "4%",
    size: 28,
    rot: 0,
    color: GOLD,
    o: 0.3,
  },

  {
    icon: "heart",
    top: "3%",
    left: "32%",
    size: 20,
    rot: -12,
    color: PALE,
    o: 0.28,
    hideOnMobile: true,
  },
  {
    icon: "note",
    top: "4%",
    left: "68%",
    size: 24,
    rot: 10,
    color: GOLD,
    o: 0.28,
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
  polaroid: (
    <>
      <rect x="4" y="2.5" width="16" height="19" rx="1.5" />
      <rect x="6.5" y="5" width="11" height="10" rx=".5" />
      <path d="M9 18.5h6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="M12 18s-3-1.9-3-3.9c0-1 .8-1.6 1.6-1.6.6 0 1.1.3 1.4.8.3-.5.8-.8 1.4-.8.8 0 1.6.6 1.6 1.6 0 2-3 3.9-3 3.9z" />
    </>
  ),
};

const Polaroid = () => {
  const outerRef = useRef(null);
  const mapRef = useRef(null);
  const gridRef = useRef(null);
  const [maxW, setMaxW] = useState(null);
  const [road, setRoad] = useState(null); // { w, h, d, hearts } in px, measured from the photos
  const roadKey = useRef("");

  // Tiny confetti squares scattered across the background (same on every render)
  const confetti = useMemo(() => {
    let seed = 7;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const colors = [GOLD, PALE, "#b8860b", "#ffffff"];
    return Array.from({ length: 30 }, (_, i) => ({
      top: `${rnd() * 100}%`,
      left: `${rnd() * 100}%`,
      size: 5 + rnd() * 5,
      rot: rnd() * 90,
      color: colors[i % colors.length],
      o: 0.25 + rnd() * 0.3,
    }));
  }, []);

  // Builds the dotted road from where the polaroids ACTUALLY are, so it follows each one:
  // it runs 1 -> 2 -> 3 -> 4, drops down the right side, then runs 8 -> 7 -> 6 -> 5.
  // Between neighbours it dips out from under one photo and tucks behind the next.
  // A heart sits at the bottom of every dip.
  const drawRoad = () => {
    const grid = gridRef.current;
    if (!grid || window.innerWidth < 768) {
      roadKey.current = "";
      setRoad(null);
      return;
    }
    const figs = Array.from(grid.querySelectorAll("figure"));
    if (figs.length < 8) return;

    const f = figs.map((el) => ({
      cx: el.offsetLeft + el.offsetWidth / 2,
      top: el.offsetTop,
      bot: el.offsetTop + el.offsetHeight,
      h: el.offsetHeight,
      w: el.offsetWidth,
    }));
    const gapY = f[4].top - f[0].bot; // space between the two rows
    const dip = Math.max(18, gapY * 0.6); // how far each dip hangs below its photos
    const order = [0, 1, 2, 3, 7, 6, 5, 4]; // the order the road visits the photos

    let d = "";
    const hearts = [];
    for (let k = 0; k < order.length - 1; k++) {
      const a = f[order[k]];
      const b = f[order[k + 1]];
      const ins = a.h * 0.12; // start/end a little inside each photo so the join is hidden
      const ay = a.bot - ins;
      if (k === 0) d += `M${a.cx} ${ay}`;

      if (Math.abs(a.top - b.top) < 5) {
        // same row: a U-shaped dip under the photos
        const by = b.bot - ins;
        const apex = a.bot + dip;
        const cy = ay + (apex - ay) / 0.75;
        d += ` C${a.cx} ${cy} ${b.cx} ${cy} ${b.cx} ${by}`;
        hearts.push({ x: (a.cx + b.cx) / 2, y: apex });
      } else {
        // photo 4 -> photo 8: a little curve down the gap between the rows
        const bulge = a.w * 0.25;
        const c1 = { x: a.cx + bulge, y: a.bot + gapY * 0.3 };
        const c2 = { x: b.cx + bulge, y: b.top - gapY * 0.3 };
        const end = { x: b.cx, y: b.top + ins };
        d += ` C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${end.x} ${end.y}`;
        d += ` L${b.cx} ${b.bot - ins}`; // passes behind photo 8 (hidden)
        hearts.push({
          x: (a.cx + 3 * c1.x + 3 * c2.x + end.x) / 8,
          y: (ay + 3 * c1.y + 3 * c2.y + end.y) / 8,
        });
      }
    }

    const next = { w: grid.offsetWidth, h: grid.offsetHeight, d, hearts };
    const key = JSON.stringify(next);
    if (key !== roadKey.current) {
      roadKey.current = key;
      setRoad(next);
    }
  };

  // On desktop, size the polaroid grid so the whole section (title + both rows)
  // fits the screen height. Phones are left alone.
  useLayoutEffect(() => {
    const fit = () => {
      const outer = outerRef.current;
      const grid = gridRef.current;
      if (!outer || !grid) return;
      if (window.innerWidth < 768) {
        setMaxW(null);
        return;
      }
      const fig = grid.querySelector("figure");
      if (!fig || !fig.offsetWidth) return;

      const ratio = fig.offsetHeight / fig.offsetWidth; // polaroid height / width
      const chrome = outer.offsetHeight - grid.offsetHeight; // title + padding
      const gapX = 40; // md:gap-x-10
      const gapY = 48; // md:gap-y-12

      // 2 rows must fit in what's left of the screen
      const cardW = (window.innerHeight - chrome - gapY) / (ratio * 2);
      let w = Math.round(cardW * 4 + gapX * 3);
      w = Math.max(560, Math.min(w, outer.clientWidth - 64, 1500));
      setMaxW((prev) => (prev === w ? prev : w));
    };

    const update = () => {
      fit();
      drawRoad();
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(gridRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className="relative isolate overflow-x-clip pt-12 pb-12 md:pt-6 md:pb-10 supporting-bg"
    >
      <style>{`
        @keyframes memories-drift {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -10px; }
        }
        .memories-icon { animation: memories-drift 8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .memories-icon { animation: none; }
        }
      `}</style>

      {/* ---------- Background ---------- */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        {/* gold lines in two corners */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <g fill="none" vectorEffect="non-scaling-stroke">
            <line
              x1="0"
              y1="260"
              x2="260"
              y2="0"
              stroke="#d4a017"
              strokeOpacity=".3"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="360"
              x2="360"
              y2="0"
              stroke="#b8860b"
              strokeOpacity=".2"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="460"
              x2="460"
              y2="0"
              stroke="#b8860b"
              strokeOpacity=".12"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1000"
              y1="340"
              x2="740"
              y2="600"
              stroke="#d4a017"
              strokeOpacity=".3"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1000"
              y1="240"
              x2="640"
              y2="600"
              stroke="#b8860b"
              strokeOpacity=".2"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1000"
              y1="140"
              x2="540"
              y2="600"
              stroke="#b8860b"
              strokeOpacity=".12"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>

        {/* tiny confetti */}
        {confetti.map((c, i) => (
          <span
            key={i}
            className="absolute"
            style={{
              top: c.top,
              left: c.left,
              width: c.size,
              height: c.size * 0.6,
              backgroundColor: c.color,
              opacity: c.o,
              rotate: `${c.rot}deg`,
              borderRadius: 1,
            }}
          />
        ))}

        {/* faint gold line icons */}
        {BG_ICONS.map((b, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`memories-icon absolute ${b.hideOnMobile ? "hidden md:block" : ""}`}
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              width: b.size,
              height: b.size,
              color: b.color,
              opacity: b.o,
              rotate: `${b.rot}deg`,
              animationDelay: `${(i % 6) * 0.9}s`,
            }}
          >
            {ICONS[b.icon]}
          </svg>
        ))}
      </div>

      {/* ---------- Content ---------- */}
      <div className="relative z-10 px-4 md:px-8">
        <h2 className="font-script text-4xl md:text-4xl lg:text-5xl text-center text-white mb-8 md:mb-6 reveal">
          Our Year Together
        </h2>

        {/* The road is drawn from the real polaroid positions (see drawRoad), behind
            the photos, so it looks like it weaves from one photo to the next. Desktop only. */}
        <div
          ref={mapRef}
          className="relative mx-auto"
          style={maxW ? { maxWidth: maxW } : undefined}
        >
          {road && (
            <>
              <svg
                className="hidden md:block absolute left-0 top-0 pointer-events-none"
                width={road.w}
                height={road.h}
                viewBox={`0 0 ${road.w} ${road.h}`}
                aria-hidden="true"
                style={{ overflow: "visible" }}
              >
                <path
                  d={road.d}
                  style={{
                    fill: "none",
                    stroke: "#ffffff",
                    strokeWidth: 3,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeDasharray: "6 12",
                    opacity: 0.9,
                  }}
                />
              </svg>

              {road.hearts.map((p, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="hidden md:block absolute z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none leading-none text-2xl"
                  style={{
                    left: p.x,
                    top: p.y,
                    color: "#ff3b5c",
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,.35))",
                  }}
                >
                  ♥
                </span>
              ))}
            </>
          )}

          <div
            ref={gridRef}
            className="relative grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 md:gap-x-10 md:gap-y-12"
          >
            {MEMORIES.map((m, index) => {
              const r = reasons[index];
              return (
                <figure
                  key={m.alt}
                  className="polaroid"
                  // a taller white strip at the bottom to hold the caption;
                  // container-type lets the caption size itself from the polaroid's width (cqw)
                  style={{
                    "--r": m.r,
                    paddingBottom: "3.3rem",
                    containerType: "inline-size",
                  }}
                >
                  <div className="polaroid-inner">
                    <img
                      src={images[index]}
                      alt={m.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {r && (
                    <>
                      {/* number tag on the corner, like a sticker */}
                      <span className="absolute -left-3 -top-3 z-10 grid h-7 w-7 place-items-center rounded-full bg-linear-to-br from-[#f2c14e] to-[#b8860b] font-sans text-[13px] font-bold text-[#080f2b] shadow-md">
                        {r.n}
                      </span>

                      {/* handwritten caption in the white strip */}
                      <figcaption
                        className="absolute inset-x-2.5 bottom-0 flex h-[3.3rem] items-center justify-center text-center leading-[1.05] text-[#172343]"
                        style={{ fontSize: "clamp(0.85rem, 7.6cqw, 1.3rem)" }}
                      >
                        {r.short || r.title}
                      </figcaption>
                    </>
                  )}
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Polaroid;
