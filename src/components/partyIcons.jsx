import React from "react";

/* ------------------------------------------------------------------
   PARTY ICONS  (drop-in replacements for the emojis)
   Each icon is an inline SVG sized in "em", so it scales with whatever
   text-* size class you put on its parent, exactly like an emoji did.
   Colours are plain hex values inside each icon, so you can change them.
   ------------------------------------------------------------------ */

const base = {
  viewBox: "0 0 64 64",
  width: "1.15em",
  height: "1.15em",
  "aria-hidden": true,
  focusable: "false",
  style: { display: "block" },
};

export function PartyFace(props) {
  return (
    <svg {...base} {...props}>
      <defs>
        <radialGradient id="pf-face" cx="40%" cy="32%" r="75%">
          <stop offset="0" stopColor="#FFE48A" />
          <stop offset="1" stopColor="#F5B82E" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="38" r="21" fill="url(#pf-face)" />
      <polygon points="12,29 35,17 17,4" fill="#FF5C8A" />
      <polygon
        points="12,29 35,17 31,15 14.5,24"
        fill="#FF3D77"
        opacity=".35"
      />
      <circle cx="17" cy="4.5" r="3.4" fill="#FFFFFF" />
      <circle cx="20.5" cy="18" r="1.5" fill="#FFFFFF" />
      <circle cx="26.5" cy="21" r="1.5" fill="#FFD25A" />
      <circle cx="22" cy="12.5" r="1.2" fill="#FFD25A" />
      <path
        d="M23 37 q3 -4.2 6 0"
        fill="none"
        stroke="#7A4A00"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M35 37 q3 -4.2 6 0"
        fill="none"
        stroke="#7A4A00"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M25.5 43.5 q6.5 8 13 0 z" fill="#8A2A12" />
      <path d="M29 47.6 q3 2.2 6 0 q-3 -2 -6 0z" fill="#FF7A8A" />
      <circle cx="22.5" cy="42" r="2.4" fill="#FF8FA3" opacity=".75" />
      <circle cx="41.5" cy="42" r="2.4" fill="#FF8FA3" opacity=".75" />
      <path
        d="M40 46 C47 44.5 52 48 50.5 52.5 C49.7 55 46.5 54.5 46.8 52"
        fill="none"
        stroke="#3B82F6"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect
        x="49"
        y="13"
        width="4.5"
        height="4.5"
        fill="#3DDC84"
        transform="rotate(20 51 15)"
      />
      <circle cx="57" cy="29" r="2.2" fill="#5AA9FF" />
      <rect
        x="5"
        y="40"
        width="4"
        height="4"
        fill="#FF8FA3"
        transform="rotate(-20 7 42)"
      />
      <circle cx="8" cy="54" r="2" fill="#FFD25A" />
      <rect
        x="53"
        y="52"
        width="4"
        height="4"
        fill="#FFD25A"
        transform="rotate(30 55 54)"
      />
    </svg>
  );
}

export function Balloon(props) {
  return (
    <svg {...base} {...props}>
      <defs>
        <radialGradient id="bl-body" cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FF7A86" />
          <stop offset="1" stopColor="#E5283C" />
        </radialGradient>
      </defs>
      <path
        d="M32 4 C45 4 51.5 14 51.5 24.5 C51.5 36 41 44.5 32 46 C23 44.5 12.5 36 12.5 24.5 C12.5 14 19 4 32 4 Z"
        fill="url(#bl-body)"
      />
      <ellipse
        cx="23.5"
        cy="16"
        rx="3.6"
        ry="7"
        fill="#FFFFFF"
        opacity=".5"
        transform="rotate(20 23.5 16)"
      />
      <path d="M32 45.5 l-4 5.5 h8 z" fill="#C21F32" />
      <path
        d="M32 51 c-5 3.5 5 7 0 12"
        fill="none"
        stroke="#E8E8EE"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Bow(props) {
  return (
    <svg {...base} {...props}>
      <defs>
        <linearGradient id="bw-loop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF8FB1" />
          <stop offset="1" stopColor="#FF4F86" />
        </linearGradient>
      </defs>
      <path d="M30 33 L19 56 L27 51.5 L32 34 Z" fill="#E63E73" />
      <path d="M34 33 L45 56 L37 51.5 L32 34 Z" fill="#E63E73" />
      <path
        d="M32 30 C22 12 5 14 6.5 28 C8 42 23 41 32 30 Z"
        fill="url(#bw-loop)"
      />
      <path
        d="M32 30 C42 12 59 14 57.5 28 C56 42 41 41 32 30 Z"
        fill="url(#bw-loop)"
      />
      <path
        d="M12 25 C16 21 22 22 26 28"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".55"
      />
      <path
        d="M52 25 C48 21 42 22 38 28"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".55"
      />
      <path
        d="M14 31 C19 33 24 32 28 30.5"
        fill="none"
        stroke="#C92B60"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".6"
      />
      <path
        d="M50 31 C45 33 40 32 36 30.5"
        fill="none"
        stroke="#C92B60"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".6"
      />
      <ellipse cx="32" cy="31" rx="5.2" ry="6.2" fill="#FF3D77" />
      <ellipse
        cx="30.5"
        cy="29"
        rx="1.6"
        ry="2.3"
        fill="#FFFFFF"
        opacity=".45"
      />
    </svg>
  );
}

export function PartyPopper(props) {
  return (
    <svg {...base} {...props}>
      <defs>
        <linearGradient id="pp-cone" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#D4A017" />
          <stop offset="1" stopColor="#FFD866" />
        </linearGradient>
      </defs>
      <path
        d="M30 21 C30 11 37 5 46 5"
        fill="none"
        stroke="#3DDC84"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M34 26 C38 15 48 13 56 15"
        fill="none"
        stroke="#FF5C8A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M38 32 C48 29 56 31 60 23"
        fill="none"
        stroke="#5AA9FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M6 58 L22 22 Q33 28 42 42 Z" fill="url(#pp-cone)" />
      <path
        d="M16.4 34.6 L29.4 47.6"
        stroke="#FF5C8A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M12.4 43.6 L20.4 51.6"
        stroke="#5AA9FF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M22 22 Q33 28 42 42"
        fill="none"
        stroke="#B8860B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="49"
        y="26"
        width="5"
        height="5"
        fill="#FFD25A"
        transform="rotate(25 51.5 28.5)"
      />
      <rect
        x="44"
        y="8"
        width="4.5"
        height="4.5"
        fill="#FF8FA3"
        transform="rotate(-15 46 10)"
      />
      <circle cx="58" cy="9" r="2.5" fill="#FFFFFF" />
      <circle cx="24" cy="10" r="2.2" fill="#5AA9FF" />
      <circle cx="52" cy="42" r="2.2" fill="#3DDC84" />
      <rect
        x="56"
        y="48"
        width="4"
        height="4"
        fill="#FF5C8A"
        transform="rotate(35 58 50)"
      />
    </svg>
  );
}

export function Gift(props) {
  return (
    <svg {...base} {...props}>
      <defs>
        <linearGradient id="gf-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BAEFF" />
          <stop offset="1" stopColor="#2F7BE0" />
        </linearGradient>
      </defs>
      <rect x="10" y="28" width="44" height="29" rx="3" fill="url(#gf-box)" />
      <rect x="7" y="20" width="50" height="11" rx="3" fill="#3B8EF0" />
      <rect
        x="7"
        y="27.5"
        width="50"
        height="3.5"
        fill="#000000"
        opacity=".12"
      />
      <rect x="28" y="20" width="8" height="37" fill="#FFD25A" />
      <path
        d="M32 20 C22 2 8 9 17 17.5 C21 21 29 20 32 20 Z"
        fill="#FFD25A"
        stroke="#E8A317"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M32 20 C42 2 56 9 47 17.5 C43 21 35 20 32 20 Z"
        fill="#FFD25A"
        stroke="#E8A317"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="20" r="3.6" fill="#F2A900" />
      <rect
        x="13"
        y="33"
        width="3"
        height="10"
        rx="1.5"
        fill="#FFFFFF"
        opacity=".28"
      />
    </svg>
  );
}

export function ConfettiBall(props) {
  return (
    <svg {...base} {...props}>
      <defs>
        <radialGradient id="cb-ball" cx="36%" cy="32%" r="80%">
          <stop offset="0" stopColor="#FFE48A" />
          <stop offset="1" stopColor="#E0A21A" />
        </radialGradient>
      </defs>
      <path
        d="M32 22 C26 12 16 10 10 14"
        fill="none"
        stroke="#FF5C8A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 22 C32 12 36 6 44 4"
        fill="none"
        stroke="#3DDC84"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 22 C40 14 50 14 56 20"
        fill="none"
        stroke="#5AA9FF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="40" r="19" fill="url(#cb-ball)" />
      <path
        d="M14.5 33 C24 40 40 40 49.5 33"
        fill="none"
        stroke="#FF5C8A"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".9"
      />
      <path
        d="M13.5 44 C24 51 40 51 50.5 44"
        fill="none"
        stroke="#5AA9FF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".9"
      />
      <ellipse
        cx="24"
        cy="29"
        rx="4"
        ry="6"
        fill="#FFFFFF"
        opacity=".4"
        transform="rotate(25 24 29)"
      />
      <rect x="29" y="18" width="6" height="7" rx="2" fill="#B8860B" />
      <rect
        x="6"
        y="30"
        width="4.5"
        height="4.5"
        fill="#FFD25A"
        transform="rotate(20 8 32)"
      />
      <circle cx="58" cy="38" r="2.4" fill="#FF8FA3" />
      <rect
        x="54"
        y="52"
        width="4.5"
        height="4.5"
        fill="#3DDC84"
        transform="rotate(-20 56 54)"
      />
      <circle cx="8" cy="52" r="2.2" fill="#5AA9FF" />
      <circle cx="50" cy="8" r="2" fill="#FFFFFF" />
    </svg>
  );
}
