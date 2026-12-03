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
  title: string;
  role: string;
  period: string;
  /** What I walked into. */
  before: string;
  /** What I left behind. */
  after: string;
  /** The one number or word that sums up the result. */
  result: string;
};

export const profile = {
  name: "Christian Lebeck",
  fullName: "Christian Lebeck Poulsen",
  location: "Copenhagen, Denmark",
  headline: "Tech product leader at Netlight",
  promise: "When nobody owns it, I do.",
  intro:
    "I take on the important work that has no clear owner, and make it move. I started as an engineer, so I can speak engineering, product and business, and earn trust on every side of a messy problem.",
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

  // Strongest first. Each case is what I walked into and what I left behind.
  cases: [
    {
      client: "JP/Politikens Hus",
      title: "Event platform",
      role: "Technical Product Manager",
      period: "2025–2026",
      before:
        "A shared Kafka-based event platform that nobody clearly owned, and few teams used.",
      after:
        "Scoped to an MVP and made self-service. Seven teams in production within six months, about half of the technical organisation.",
      result: "7 teams",
    },
    {
      client: "JP/Politikens Hus",
      title: "Multi-brand platform consolidation",
      role: "Programme & Transformation Lead",
      period: "2026",
      before:
        "A platform consolidation and reorganisation across several brands, with no agreed shape.",
      after:
        "A phased programme with governance and an operating model, and around 80 people pulling in the same direction.",
      result: "80 people",
    },
    {
      client: "TV 2 Danmark",
      title: "TV 2 Play signup and checkout",
      role: "Tech Lead & Interim Product Manager",
      period: "2022–2025",
      before:
        "The team behind the flows Danes use to buy TV 2 Play had no product manager and worked from ticket to ticket.",
      after:
        "A discovery-led team running OKRs and experiments. It grew from two to five engineers and delivered two critical business initiatives.",
      result: "2 → 5",
    },
    {
      client: "TV 2 Danmark",
      title: "Security compliance for TV 2 Play",
      role: "Project Lead",
      period: "2024–2025",
      before:
        "A high-stakes security standard to meet, spread across engineering, infrastructure, vendors and a steering group.",
      after:
        "One plan everyone stood behind, through to a passed external audit.",
      result: "Passed",
    },
  ] satisfies Case[] as Case[],

  /** Where the pattern comes from: origin, turning point, pattern. */
  story: [
    "I started as an engineer. At Impactly, the startup I helped build, our first product had no business model. I ran the Design Sprint that found a new direction, and that product went on to win paying customers and funding.",
    "That's when I learned that the most valuable work is often the work nobody owns. I've been taking it on ever since.",
  ],

  /** The short version, for anyone checking the facts. The full history is on LinkedIn. */
  background: [
    "Netlight, 2022–now",
    "Partner at Impactly, 2020–2023",
    "Developer at Blackbird, 2018–2020",
    "M.Sc. Computer Science, DTU",
  ],
};
