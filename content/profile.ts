/**
 * Homepage content for christianlebeck.com. Stories for the Selected
 * experiences page live in content/experiences.ts.
 *
 * To update the site, edit the values below and push to main. Vercel
 * redeploys automatically.
 *
 * Voice: plain, first person, the way I'd say it to a colleague over coffee.
 * The homepage introduces me, shows one thing I'm curious about, and points
 * to the stories. Titles, dates and contact live on LinkedIn.
 */

export const profile = {
  name: "Christian Lebeck",
  fullName: "Christian Lebeck Poulsen",
  location: "Copenhagen, Denmark",
  /** Short role line for search results and structured data. */
  headline: "Product and technology at Netlight",
  greeting: "Hi, I’m Christian.",
  intro:
    "I work with product and technology at Netlight in Copenhagen. I started out as a software engineer.",
  description:
    "Hi, I’m Christian. I work with product and technology at Netlight in Copenhagen. I started out as a software engineer.",
  linkedInUrl: "https://www.linkedin.com/in/christian-lebeck/",
  siteUrl: "https://christianlebeck.com",
  photo: {
    src: "/images/christian.png",
    alt: "Portrait of Christian Lebeck, smiling",
    width: 1200,
    height: 1843,
  },

  /** One thing I'm curious about right now, shown with a sketch. */
  curiosity: {
    question: "Can you draw a workshop on one page?",
    text: "I’ve been trying to plan workshops with boxes and arrows. The bit I keep getting stuck on is the box marked “decide”. Quite a lot has to happen in that box.",
  },

  /** The homepage link to the Selected experiences page. */
  experiencesLink: {
    label: "A few things I’ve worked on",
    teaser:
      "Including a startup that had a product before it had a business model.",
  },
};
