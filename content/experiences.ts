/**
 * Stories for the Selected experiences page (/experiences).
 *
 * First person: "I" for my assumptions, decisions and contributions, "we" for
 * shared work. Credit colleagues for what they brought. Be generous to
 * clients and teammates, and use a generic setting where a client name adds
 * little. Only publish what actually happened.
 *
 * A story only appears on the site once it is marked `ready`. Until at least
 * one story is ready, the page returns 404 and the homepage doesn't link to
 * it. The drafts below are put together from CV facts. Replace them with
 * Christian's own words before marking them ready.
 */

export type Experience = {
  /** Used as the anchor on the page, e.g. /experiences#useful-guess. */
  slug: string;
  title: string;
  /** Where and when, in plain words. */
  setting: string;
  paragraphs: string[];
  /** Written in Christian's own words and approved by him. */
  ready: boolean;
};

export const experiences: Experience[] = [
  {
    slug: "useful-guess",
    title: "Making a useful guess",
    setting: "A shared event platform at a Danish media group, 2025–2026",
    paragraphs: [
      "For about a year, I was the product manager for a shared event platform at a Danish media group. It lets teams send each other real-time data, instead of building their own integrations between systems.",
      "The engineers on the team knew the technology far better than I did. So I often had to make a guess about what we should do next, and rely on them to correct me.",
      "One change I made was to how teams got onto the platform. Instead of helping each team on request, we focused on self-service onboarding. That freed up our time and made it easier for teams to start. Within six months, seven teams were using the platform in production, about half of the technical organisation.",
    ],
    ready: false,
  },
  {
    slug: "who-pays",
    title: "We had a product. Who was going to pay for it?",
    setting: "Impactly, a startup I helped build, 2020–2023",
    paragraphs: [
      "Impactly helps social service providers document the impact of their work, so funding can go to what works best. I helped build it, first as a developer and later as a partner.",
      "Early on, we had a product before we had a business model. We knew what we had built. We didn’t know who was going to pay for it.",
      "I ran a Design Sprint to work that out. It’s a short, structured week: map the problem, sketch ideas, decide on one, build a quick prototype and test it with real people. It helped us find a new direction.",
      "I also interviewed experts and potential customers, ran co-creation workshops, and built the platform with our CTO. When it launched, 15 organisations subscribed.",
    ],
    ready: false,
  },
];

/** The stories visitors can see. */
export const publishedExperiences = experiences.filter((story) => story.ready);
