/**
 * All content on christianlebeck.com lives in this file.
 *
 * To update the site, edit the values below and push. Vercel redeploys
 * automatically.
 */

export type Work = {
  /** Client or product name. For anonymised work, describe the client instead, e.g. "Nordic media group". */
  client: string;
  /** Set to true when the client cannot be named publicly. */
  anonymised?: boolean;
  title: string;
  role: string;
  period: string;
  summary: string;
  tags: string[];
  /** Optional screenshot in /public/images. Leave out for anonymised work. */
  image?: { src: string; alt: string; width: number; height: number };
  /** Optional public link to the product or a write-up. */
  url?: string;
};

export type Role = {
  company: string;
  title: string;
  period: string;
  summary?: string;
};

export const profile = {
  name: "Christian Lebeck",
  location: "Copenhagen, Denmark",
  // TODO(LinkedIn): replace with the current headline.
  headline: "Software engineer and consultant at Netlight",
  // TODO(LinkedIn): replace with the agreed positioning line.
  tagline: "I help product teams build the right thing, and build it well.",
  // TODO(LinkedIn): replace with a short version of the About section.
  intro:
    "After almost three years building products in a startup, I learned that there is nothing so useless as doing efficiently what should not be done at all. Today I combine hands-on engineering with product discovery, so the software teams ship creates real value.",
  linkedInUrl: "https://www.linkedin.com/in/christian-lebeck/",
  siteUrl: "https://christianlebeck.com",
  photo: {
    src: "/images/christian.png",
    alt: "Christian Lebeck smiling with arms crossed",
    width: 1200,
    height: 1843,
  },

  // TODO(LinkedIn): add Netlight assignments (named or anonymised).
  work: [
    {
      client: "Impactly",
      title: "Social impact measurement platform",
      role: "Software engineer",
      period: "2021–2022",
      summary:
        "Built, together with one other developer, a platform where social service providers, NGOs and companies collect, analyse and report the social value of their work. Ran the Design Sprint that set the product's direction.",
      tags: ["React", "TypeScript", ".NET", "AWS", "Design Sprint"],
      image: {
        src: "/images/impactly.png",
        alt: "Impactly's website in 2022",
        width: 1600,
        height: 907,
      },
    },
    {
      client: "Diti",
      title: "Counselling app for children and young people",
      role: "Software engineer",
      period: "2020–2021",
      summary:
        "A platform where children and young people find and connect with social service providers who can offer them counselling.",
      tags: ["React", "TypeScript", ".NET", "AWS"],
      image: {
        src: "/images/diti.png",
        alt: "Diti's website",
        width: 1600,
        height: 875,
      },
    },
  ] satisfies Work[] as Work[],

  // TODO(LinkedIn): replace with the experience section, newest first.
  experience: [
    {
      company: "Netlight",
      title: "Consultant",
      period: "2022–present",
    },
    {
      company: "Impactly",
      title: "Software engineer",
      period: "2019–2022",
    },
  ] satisfies Role[] as Role[],
};
