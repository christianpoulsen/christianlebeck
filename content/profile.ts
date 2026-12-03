/**
 * All content on christianlebeck.com lives in this file.
 *
 * To update the site, edit the values below and push to main. Vercel
 * redeploys automatically.
 *
 * The brand in one line: when important work has no clear owner, I take it
 * and make it move. Every piece of copy should prove that, in plain words
 * and numbers. If a sentence could sit on any consultant's site, cut it.
 */

export type Case = {
  /** Client or product name. For anonymised work, describe the client instead, e.g. "Nordic media group". */
  client: string;
  role: string;
  period: string;
  /** The result, set large. Keep it to a number or a single word. */
  result: string;
  /** A few words under the result that say what it counts. */
  resultLabel: string;
  /** One sentence: the situation I took on. Shown muted. */
  context: string;
  /** One sentence: what changed. Shown in full ink. */
  outcome: string;
};

export const profile = {
  name: "Christian Lebeck",
  fullName: "Christian Lebeck Poulsen",
  location: "Copenhagen, Denmark",
  headline: "Tech product leader at Netlight",
  /** The headline. The second part is set in italics. */
  promise: ["When nobody owns it,", "I do."],
  intro:
    "I take on the important work that has no clear owner, and make it move. I started as an engineer, so I speak engineering, product and business, and earn trust on every side of a messy problem.",
  /** Used for search results and link previews. */
  description:
    "Christian Lebeck is a tech product leader at Netlight in Copenhagen. He takes on the important work that has no clear owner, and makes it move.",
  linkedInUrl: "https://www.linkedin.com/in/christian-lebeck/",
  siteUrl: "https://christianlebeck.com",
  photo: {
    src: "/images/christian.png",
    alt: "Christian Lebeck smiling with arms crossed",
    width: 1200,
    height: 1843,
  },

  // Strongest first. Each case: the situation I took on, then what changed.
  cases: [
    {
      client: "JP/Politikens Hus",
      role: "Technical Product Manager",
      period: "2025–26",
      result: "7",
      resultLabel: "teams in production",
      context: "A shared event platform that nobody clearly owned.",
      outcome:
        "Six months later, half the technical organisation was using it in production.",
    },
    {
      client: "JP/Politikens Hus",
      role: "Programme & Transformation Lead",
      period: "2026",
      result: "80",
      resultLabel: "people, one direction",
      context:
        "A multi-brand platform consolidation and reorganisation, still finding its shape.",
      outcome:
        "Now a phased programme with clear governance and one operating model.",
    },
    {
      client: "TV 2 Danmark",
      role: "Tech Lead & Interim Product Manager",
      period: "2022–25",
      result: "2→5",
      resultLabel: "engineers",
      context:
        "The TV 2 Play signup and checkout team, without a product manager.",
      outcome:
        "I stepped in and made it a discovery-led team. It grew and delivered two critical business initiatives.",
    },
    {
      client: "TV 2 Danmark",
      role: "Project Lead",
      period: "2024–25",
      result: "Passed",
      resultLabel: "external audit",
      context:
        "A high-stakes security standard spanning engineering, infrastructure and vendors.",
      outcome: "One plan everyone stood behind, all the way to the audit.",
    },
  ] satisfies Case[] as Case[],

  /** Where the pattern comes from: origin, turning point, pattern. */
  story: [
    "I started as an engineer. At Impactly, the startup I helped build, our first product had no business model. I ran the Design Sprint that found a new direction, and that product went on to win paying customers and funding.",
    "That’s when I learned that the most valuable work is often the work nobody owns. I’ve been taking it on ever since.",
  ],

  /** The short version, for anyone checking the facts. The full history is on LinkedIn. */
  background: [
    "Netlight, 2022–now",
    "Partner at Impactly, 2020–2023",
    "Developer at Blackbird, 2018–2020",
    "M.Sc. Computer Science, DTU",
  ],
};
