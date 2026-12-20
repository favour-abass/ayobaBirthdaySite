import React, { useMemo } from "react";
import qrCode from "./assets/images/qrcode.png";
import screenshot from "./assets/images/spotify.jpeg";
import vinyl from "./assets/images/vinyl.png";
import goldMusic from "./assets/images/gold-music.png";
import blueMusic from "./assets/images/blue-music.png";
import headphones from "./assets/images/headphones.png";
import { reasonsFor } from "./reasons";

// thing 22 from reasons.js: a note stuck between the playlist card and the vinyl
const [note] = reasonsFor("playlist");

/* Shows just part of an image. Your blue-music and headphones files have a lot of
   empty transparent space around the artwork, so this crops to the artwork itself.
   iw/ih = the image's real size, x/y/w/h = the box to show (all in the image's own pixels). */
const Cropped = ({ src, iw, x, y, w, h, className = "", imgStyle }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none overflow-hidden ${className}`}
    style={{ aspectRatio: `${w} / ${h}` }}
  >
    <img
      src={src}
      alt=""
      draggable="false"
      className="absolute max-w-none"
      style={{
        width: `${(iw / w) * 100}%`,
        left: `${(-x / w) * 100}%`,
        top: `${(-y / h) * 100}%`,
        ...imgStyle,
      }}
    />
  </div>
);

/* ------------------------------------------------------------------
   BACKGROUND SVG ICONS  (faint gold line icons, music themed)
   Positions are % of the section. Use left OR right, and top.
   size = px, rot = tilt, o = opacity. Add, remove or move freely.
   They sit behind everything, so they only show in the free spaces.
   ------------------------------------------------------------------ */
const GOLD = "#d4a017";
const PALE = "#f2c14e";
const BG_ICONS = [
  // left margin
  {
    icon: "headphones",
    top: "12%",
    left: "3%",
    size: 40,
    rot: -8,
    color: GOLD,
    o: 0.32,
  },
  {
    icon: "heart",
    top: "30%",
    left: "7%",
    size: 26,
    rot: 12,
    color: PALE,
    o: 0.3,
  },
  {
    icon: "cassette",
    top: "50%",
    left: "3%",
    size: 42,
    rot: -6,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "note",
    top: "68%",
    left: "6%",
    size: 30,
    rot: 10,
    color: PALE,
    o: 0.3,
  },

  // top edge
  {
    icon: "equalizer",
    top: "4%",
    left: "22%",
    size: 30,
    rot: 0,
    color: GOLD,
    o: 0.3,
  },
  {
    icon: "notes",
    top: "3%",
    left: "44%",
    size: 34,
    rot: -10,
    color: PALE,
    o: 0.3,
  },
  {
    icon: "mic",
    top: "4%",
    left: "62%",
    size: 32,
    rot: 12,
    color: GOLD,
    o: 0.3,
  },

  // gap between the Spotify card and the vinyl
  {
    icon: "heart",
    top: "18%",
    left: "41%",
    size: 24,
    rot: -10,
    color: PALE,
    o: 0.32,
  },
  {
    icon: "play",
    top: "42%",
    left: "40%",
    size: 34,
    rot: 6,
    color: GOLD,
    o: 0.28,
  },
  {
    icon: "volume",
    top: "60%",
    left: "41%",
    size: 30,
    rot: -6,
    color: GOLD,
    o: 0.28,
  },

  // right margin
  {
    icon: "envelope",
    top: "30%",
    right: "2%",
    size: 34,
    rot: 8,
    color: PALE,
    o: 0.3,
  },
  {
    icon: "note",
    top: "48%",
    right: "4%",
    size: 28,
    rot: -10,
    color: GOLD,
    o: 0.3,
  },

  // bottom edge
  {
    icon: "cassette",
    top: "92%",
    left: "30%",
    size: 34,
    rot: 8,
    color: GOLD,
    o: 0.28,
  },
  {
    icon: "heart",
    top: "93%",
    left: "42%",
    size: 22,
    rot: -8,
    color: PALE,
    o: 0.3,
  },
  {
    icon: "equalizer",
    top: "91%",
    left: "52%",
    size: 28,
    rot: 0,
    color: GOLD,
    o: 0.26,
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
      <ellipse cx="8" cy="17.5" rx="3" ry="2.3" />
      <path d="M11 17.5V4c3 1 6 2 6 6" />
    </>
  ),
  notes: (
    <>
      <path d="M9 18V5l11-2v13" />
      <ellipse cx="6.5" cy="18" rx="2.5" ry="2" />
      <ellipse cx="17.5" cy="16" rx="2.5" ry="2" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 15v-3a8 8 0 0116 0v3" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
  cassette: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <circle cx="8.5" cy="11.5" r="2" />
      <circle cx="15.5" cy="11.5" r="2" />
      <path d="M7 19l1.5-3h7l1.5 3" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M9 21h6" />
    </>
  ),
  equalizer: <path d="M5 20V12M9.5 20V5M14 20V9M18.5 20V14" />,
  play: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
  volume: (
    <>
      <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" />
      <path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11" />
    </>
  ),
};

// white "sticker" outline so the dark headphones show up on the navy background
const STICKER =
  "drop-shadow(2px 0 0 #fff) drop-shadow(-2px 0 0 #fff) drop-shadow(0 2px 0 #fff) drop-shadow(0 -2px 0 #fff)";

const Playlist = () => {
  // Tiny confetti squares scattered across the background (same on every render)
  const confetti = useMemo(() => {
    let seed = 5;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const colors = [GOLD, PALE, "#b8860b", "#ffffff"];
    return Array.from({ length: 28 }, (_, i) => ({
      top: `${rnd() * 100}%`,
      left: `${rnd() * 100}%`,
      size: 5 + rnd() * 5,
      rot: rnd() * 90,
      color: colors[i % colors.length],
      o: 0.22 + rnd() * 0.3,
    }));
  }, []);

  return (
    <div className="relative isolate overflow-hidden py-20 px-33 grid grid-cols-12 gap-20 supporting-bg">
      <style>{`
        @keyframes playlist-float {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -10px; }
        }
        @keyframes playlist-drift {
          0%, 100% { translate: 0 0; }
          50%      { translate: 0 -10px; }
        }
        @keyframes playlist-spin {
          from { rotate: 0deg; }
          to   { rotate: 360deg; }
        }
        @keyframes playlist-sway {
          0%, 100% { rotate: -2.5deg; translate: -3px 0; }
          50%      { rotate: 2.5deg;  translate: 3px 0; }
        }
        @keyframes playlist-shine {
          0%, 100% { background-position: 0% 50%; }
          50%      { background-position: 100% 50%; }
        }
        .playlist-float { animation: playlist-float 5s ease-in-out infinite; }
        /* the record turns slowly and steadily, like it's playing */
        .playlist-spin  { animation: playlist-spin 14s linear infinite; transform-origin: 50% 50%; }
        /* the QR code sways gently, like a card hanging from a string */
        .playlist-sway  { animation: playlist-sway 5s ease-in-out infinite; transform-origin: 50% 0%; }
        /* the gold frame has a slow shimmer */
        .playlist-frame {
          background-image: linear-gradient(120deg, #b8860b, #f2c14e 25%, #d4a017 50%, #f2c14e 75%, #b8860b);
          background-size: 250% 250%;
          animation: playlist-shine 8s ease-in-out infinite;
        }
        .playlist-drift { animation: playlist-drift 8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .playlist-float, .playlist-drift, .playlist-spin, .playlist-sway, .playlist-frame { animation: none; }
        }
      `}</style>

      {/* ---------- Background SVGs (furthest back) ---------- */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        {/* two dotted wavy lines, like a music staff drifting across */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <path
            d="M-10 70 C140 20 260 120 420 70 S700 20 860 75 S960 100 1010 60"
            fill="none"
            stroke="#d4a017"
            strokeOpacity=".25"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-10 545 C130 500 280 585 450 545 S720 480 870 545 S970 575 1010 540"
            fill="none"
            stroke="#d4a017"
            strokeOpacity=".25"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            vectorEffect="non-scaling-stroke"
          />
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
            className="playlist-drift absolute"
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

      {/* ---------- Decorations ---------- */}
      {/* gold music staff flowing in from the bottom-right corner (behind everything) */}
      <img
        src={goldMusic}
        alt=""
        aria-hidden="true"
        draggable="false"
        className="pointer-events-none select-none absolute -z-10 bottom-0 right-0 w-[55%] max-w-none"
      />

      {/* blue music notes, top-right (behind) */}
      <Cropped
        src={blueMusic}
        iw={735}
        x={67}
        y={286}
        w={600}
        h={162}
        className="absolute -z-10 top-[6%] right-[3%] w-[20%]"
      />

      {/* blue music notes again, mirrored, under the playlist card (behind) */}
      <Cropped
        src={blueMusic}
        iw={735}
        x={67}
        y={286}
        w={600}
        h={162}
        className="absolute -z-10 bottom-[3%] left-[6%] w-[16%] -scale-x-100 opacity-80"
      />

      {/* headphones resting on the edge of the vinyl (in front) */}
      <Cropped
        src={headphones}
        iw={736}
        x={214}
        y={392}
        w={317}
        h={288}
        className="playlist-float absolute z-30 bottom-[9%] left-[39%] w-[10%] -rotate-12"
        imgStyle={{ filter: STICKER }}
      />

      {/* ---------- Your section (unchanged) ---------- */}
      {/* Spotify screenshot in a gold frame: gold edge, thin navy gap, thin gold line, then the picture */}
      <div className="mx-auto col-span-5 self-start w-80 rounded-[1.4rem] p-1.25 playlist-frame shadow-[0_0_28px_rgba(212,160,23,0.28),0_10px_30px_rgba(0,0,0,0.35)]">
        <div className="rounded-[1.1rem] bg-[#080f2b] p-1.25">
          <div className="rounded-[0.8rem] p-0.5 bg-[#d4a017]/80">
            <img
              className="block w-full rounded-[0.65rem]"
              src={screenshot}
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="relative col-span-7">
        <img
          src={qrCode}
          alt=""
          className="playlist-sway absolute z-20 top-20 left-60 w-sm"
        />
        <img src={vinyl} alt="" className="playlist-spin absolute z-10 w-md" />
      </div>

      {/* The note: sits under the content on small screens, stuck beside the vinyl on big ones */}
      {note && (
        <div className="col-span-12 mx-auto w-full max-w-sm lg:contents">
          <div className="relative z-30 rounded-md bg-[#fffaf0] px-4 py-3 text-center text-[#172343] shadow-[0_8px_18px_rgba(0,0,0,0.4)] lg:absolute lg:left-[38.5%] lg:top-[11%] lg:w-[clamp(11rem,15vw,15rem)] lg:-rotate-2">
            <span className="absolute -left-2 -top-3 grid h-7 w-7 place-items-center rounded-full bg-linear-to-br from-[#f2c14e] to-[#b8860b] font-sans text-[13px] font-bold text-[#080f2b] shadow">
              {note.n}
            </span>
            <p className="text-[clamp(1.2rem,1.7vw,1.6rem)] leading-[1.15]">
              {note.title}
            </p>
            {note.note && (
              <p className="mt-1 font-sans text-[0.8rem] leading-snug text-[#172343]/75">
                {note.note}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Playlist;
