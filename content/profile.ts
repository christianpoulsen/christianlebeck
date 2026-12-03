/**
 * All content on christianlebeck.com lives in this file.
 *
 * To update the site, edit the values below and push to main. Vercel
 * redeploys automatically.
 */

export type Work = {
  /** Client or product name. For anonymised work, describe the client instead, e.g. "Nordic media group". */
  client: string;
  title: string;
  role: string;
  period: string;
  summary: string;
  tags: string[];
};

export type Role = {
  title: string;
  company: string;
  period: string;
  summary?: string;
};

export const profile = {
  name: "Christian Lebeck",
  fullName: "Christian Lebeck Poulsen",
  location: "Copenhagen, Denmark",
  headline: "Tech product leader at Netlight",
  tagline: "I help organisations move from ambiguity to direction.",
  intro:
    "I work where technology, product and business meet, often where ownership is unclear, pressure is high and dependencies are heavy. I set strategy, define outcomes and help teams deliver with confidence. Today I lead platforms, programmes and product teams in large organisations and startups.",
  linkedInUrl: "https://www.linkedin.com/in/christian-lebeck/",
  siteUrl: "https://christianlebeck.com",
  photo: {
    src: "/images/christian.png",
    alt: "Christian Lebeck smiling with arms crossed",
    width: 1200,
    height: 1843,
  },

  work: [
    {
      client: "JP/Politikens Hus",
      title: "Multi-brand platform consolidation",
      role: "Programme & Transformation Lead",
      period: "2026",
      summary:
        "Turned an ambiguous platform consolidation and reorganisation at one of Denmark's largest media groups into a phased programme. Built its governance and operating model, and kept technology, product and leadership aligned across around 80 people.",
      tags: [
        "Programme management",
        "Operating model",
        "Executive communication",
      ],
    },
    {
      client: "JP/Politikens Hus",
      title: "Event platform, from zero to adoption",
      role: "Technical Product Manager",
      period: "2025–2026",
      summary:
        "Took product leadership of a shared Kafka-based event platform amid unclear ownership. Scoped ruthlessly to an MVP and shifted the team to self-service onboarding. Within six months, seven teams used it in production, about half of the technical organisation.",
      tags: ["Platform product", "Strategy", "Stakeholder alignment"],
    },
    {
      client: "TV 2 Danmark",
      title: "Security compliance for TV 2 Play",
      role: "Project Lead",
      period: "2024–2025",
      summary:
        "Led a high-stakes compliance initiative to align the customer-facing app with industry security standards. Brought engineering, infrastructure, vendors and the steering group behind one plan, through to a successful external audit.",
      tags: ["Compliance", "Risk management", "Change management"],
    },
    {
      client: "TV 2 Danmark",
      title: "TV 2 Play signup and checkout",
      role: "Product Engineer, Tech Lead & Interim PM",
      period: "2022–2025",
      summary:
        "Built and led the flows Danes use to buy TV 2 Play. As interim Product Manager, turned a reactive team into a discovery-led one with OKRs and experiments. The team grew from two to five engineers and delivered two critical business initiatives.",
      tags: ["Product discovery", "OKRs", "TypeScript", "Next.js", "AWS"],
    },
  ] satisfies Work[] as Work[],

  /** The "How I got here" section: a short narrative, the lesson that shaped it, then the timeline. */
  story: {
    paragraphs: [
      "I started as a developer, building web apps for production line managers while studying computer science at DTU, with an exchange in Japan along the way.",
      "At the startup Impactly, I went from developer to partner and took a product from customer research to launch, paying customers and funding. It taught me that great code is wasted on the wrong problem.",
      "Since joining Netlight in 2022, I've grown from engineer to product and programme leader, first at TV 2 and then at JP/Politikens Hus.",
    ],
    lesson:
      "There is nothing so useless as doing efficiently what should not be done at all.",
    lessonSource: "After Peter Drucker. The lesson startup life taught me.",
  },

  // Newest first. Each summary is the turning point of that chapter.
  experience: [
    {
      title: "Associate Manager & Senior Consultant",
      company: "Netlight",
      period: "2022–present",
      summary:
        "From product engineer on TV 2 Play to interim product manager, then platform and programme leadership at JP/Politikens Hus. Associate Manager since 2026.",
    },
    {
      title: "Partner & Digital Product Engineer",
      company: "Impactly",
      period: "2020–2023",
      summary:
        "Moved from building the product to leading it: customer research, Design Sprints and roadmap, through to launch and early-stage funding.",
    },
    {
      title: "Assistant Software Developer",
      company: "Blackbird",
      period: "2018–2020",
      summary:
        "First steps as a developer, building a data visualisation and Industry 4.0 web app with TypeScript, React and GraphQL.",
    },
  ] satisfies Role[] as Role[],

  education: [
    "M.Sc. Computer Science and Engineering, Technical University of Denmark (DTU)",
    "B.Sc. Software Technology, DTU",
    "Exchange studies in information technology, Tohoku University, Japan",
  ],
};
