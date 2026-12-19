/* ------------------------------------------------------------------
  24 THINGS I LOVE ABOUT YOU
  All the wording lives here, so words can be fixed and every section updates.
  title = the main line      note = optional extra line
  short = optional shorter title, used where space is tight (polaroid captions)
   ------------------------------------------------------------------ */
export const REASONS = [
  {
    title: "I love how kind you are",
    note: "That was the first thing I experienced about you, your kindness! When you got me kuli kuli at work. You didn't have to but you did, even when you didn't even know me.",
  },
  {
    title: "I love how intentional you are",
    note: "You show clear efforts into making me happy and I love that about you.",
  },
  {
    title: "I love how expressive you are",
    note: "You're able to express your emotions without holding back.",
  },
  { title: "I love how you make me laugh" },
  { title: "I love that you're thoughtful" },
  { title: "I love that you pay attention to every little detail about me and us" },
  { title: "I love that you're ambitious and diligent" },
  { title: "I love your silly laugh" },
  { title: "I love your voice" },
  { title: "I love your physique" },
  { title: "I love how you love God" },
  {
    title: "I love the way you love and show up for your family",
    short: "I love how you show up for your family",
    note: "Need I say less?",
  },
  { title: "I love how you always compliment me" },
  { title: "I love how you're always quick to forgive" },
  { title: "I love how you always want to be around me" },
  {
    title: "I love how you always check up on me",
    note: "Even on days when you're mad at me.",
  },
  {
    title: "I love how you always walk on the side of the sidewalk",
    note: "Just to make sure I'm safe.",
  },
  {
    title: "I love that you're a gentleman",
    note: "Always opening doors for me.",
  },
  {
    title: "I love those lil kisses you be giving me on my cheek",
    note: "Basically all over my face… teehee",
  },
  { title: "I love the happiness you bring into my life" },
  { title: "I love how you're able to make me feel better whenever I'm sad or stressed" },
  { title: "I love how you make me feel safe and seen" },
  {
    title: "I love how you always want to make new memories with me",
    note: "Lastly…",
  },
  {
    title: "I love you",
    note: "I love you for being you, I love your heart and every single thing that makes you, you. I love you my buba 🐾💕",
  },
].map((r, i) => ({ n: i + 1, ...r }));

/* How the 24 are shared between the sections, in the order they appear on the page.
   If you move a section, reorder this list; the numbers follow automatically.
   The counts must add up to 24. */
const SPLIT = [
  ["postcard", 6], // 1 to 6   notes at the sides of the two postcards
  ["polaroid", 8], // 7 to 14  a caption on each polaroid
  ["video", 7],    // 15 to 21 a caption under each video
  ["footer", 3],   // 22 to 24 the finale
];

export const reasonsFor = (section) => {
  let start = 0;
  for (const [name, count] of SPLIT) {
    if (name === section) return REASONS.slice(start, start + count);
    start += count;
  }
  return [];
};