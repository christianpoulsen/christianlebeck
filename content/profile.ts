/**
 * Homepage content for christianlebeck.com. Stories for the Selected
 * experiences page live in content/experiences.ts.
 *
 * To update the site, edit the values below and push to main. Vercel
 * redeploys automatically.
 *
 * The words here are Christian's own, edited lightly. Keep it that way: AI
 * can help with structure and grammar, but not supply the substance.
 * Titles, dates and contact live on LinkedIn.
 */

import type { SketchName } from "@/components/sketches/data";

export type Section = {
  /** One of the section's own lines, set large above it. */
  pull: string;
  paragraphs: string[];
  /** A sketch from components/sketches/data.ts. */
  sketch: SketchName;
  /** "beside": a small card next to the text. "below": larger, under the text. */
  sketchPlacement: "beside" | "below";
};

export const profile = {
  name: "Christian Lebeck",
  /** Set in type. The surname follows it in handwriting. */
  firstName: "Christian",
  fullName: "Christian Lebeck Poulsen",
  location: "Copenhagen, Denmark",
  /** Short role line for search results and structured data. */
  headline: "Product and technology at Netlight",
  /**
   * The homepage's heading. The surname and a full stop follow it in
   * handwriting: "Hello, I’m Christian Lebeck."
   */
  greeting: "Hello, I’m Christian",
  /** The first paragraph, right under the greeting. */
  opening:
    "My work sits at the intersection of software and business, at Netlight in Copenhagen. My background is in software engineering, but my heart is in solving problems that mean something to us.",
  /**
   * The rest of the homepage text, split into sections. Each section opens
   * with one of its own lines set large, and has a sketch.
   */
  sections: [
    {
      pull: "Why do people choose this over that?",
      paragraphs: [
        "Your world, like mine, has probably become more and more digital. Early in my career, that realisation made me want to master it – or at least understand, control and shape it.",
        "The funny thing is that having an impact in the digital world depends heavily on understanding the human one. Why do people choose this over that? What would make them go from that to this? Behaviour. And understanding why we do what we do is a skill rooted deeply in the human world, the one we seek to influence through the digital one.",
      ],
      sketch: "choose",
      sketchPlacement: "beside",
    },
    {
      pull: "They untangle complex problems.",
      paragraphs: [
        "That’s why I love working with designers. Not just for their obsessive focus on users and our human quirks, but for how they think. They untangle complex problems, and they manage to utilise our own strengths as humans through visual elements and storytelling, making it easier for everyone involved to understand what it is we are looking at.",
        "I’d love to be a designer myself. I might never get the touch for details, but that’s fine, as long as I can learn to think and show the world like one.",
      ],
      sketch: "untangle",
      sketchPlacement: "beside",
    },
    {
      pull: "What would have to be true?",
      paragraphs: [
        "I respect business people when they’re faced with a choice and its consequences. They have to make sure the solution is financially sustainable, so it can live for as long as it provides value. Because a product that helps people but can’t pay for itself will, at some point, stop helping those people.",
        "Then there are those who not only understand the realities of the human world, but seek inspiration and create visions to move the edges of what the digital world can do for it. They confer with engineers and designers on what’s possible right now, and what would have to be true to make something new possible. Those are the ones I admire.",
      ],
      sketch: "fork",
      sketchPlacement: "beside",
    },
    {
      pull: "That’s when the magic happens.",
      paragraphs: [
        "When all three are in the room, magic happens. Part of me is each and every one of them. Each brings strengths to the table, and being a bit of all three helps me work with exactly these roles. It helps me empathise and understand the work, speak multiple languages and translate across functions. And, more often than not, it helps me shape a shared goal, set expectations for how each one’s strengths are used, and make sure boundaries and responsibilities are clear, so everyone knows who does what. That’s when the magic happens.",
      ],
      sketch: "room",
      sketchPlacement: "below",
    },
  ] satisfies Section[] as Section[],
  /** The last line on the page. The middle part is the link to LinkedIn. */
  closing: {
    before: "Monologue over.",
    link: "Reach me on LinkedIn",
    after: "if you want to turn it into a dialogue.",
  },
  /** Used for search results and link previews. */
  description:
    "Hello, I’m Christian. My work sits at the intersection of software and business, at Netlight in Copenhagen.",
  linkedInUrl: "https://www.linkedin.com/in/christian-lebeck/",
  siteUrl: "https://christianlebeck.com",

  /** The homepage link to the Selected experiences page. */
  experiencesLink: {
    label: "A few things I’ve worked on",
    teaser:
      "Including a startup that had a product before it had a business model.",
  },
};
