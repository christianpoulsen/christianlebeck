import { Fragment } from "react";
import Link from "next/link";
import { HandwrittenLebeck } from "@/components/HandwrittenLebeck";
import { LinkedInLink } from "@/components/LinkedInLink";
import { ArrowIcon, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Sketch } from "@/components/Sketch";
import { WriteWhenVisible } from "@/components/WriteWhenVisible";
import { publishedExperiences } from "@/content/experiences";
import { profile, type Section } from "@/content/profile";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.fullName,
    url: profile.siteUrl,
    jobTitle: profile.headline,
    worksFor: { "@type": "Organization", name: "Netlight" },
    description: profile.description,
    alumniOf: "Technical University of Denmark",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Copenhagen",
      addressCountry: "DK",
    },
    sameAs: [profile.linkedInUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Christian's own words. */}
        <section className="pt-12 md:pt-24">
          <h1 className="text-ink font-serif text-6xl leading-none tracking-tight sm:text-8xl">
            {profile.greeting}{" "}
            <WriteWhenVisible>
              <HandwrittenLebeck written fullStop />
            </WriteWhenVisible>
          </h1>
          <p className="mt-10 max-w-2xl text-xl leading-relaxed text-pretty">
            {profile.opening}
          </p>
        </section>

        {profile.sections.map((section) => (
          <StorySection key={section.sketch} section={section} />
        ))}

        {/* The stories, once any are published. */}
        {publishedExperiences.length > 0 && (
          <div className="border-rule mt-20 border-y py-8 md:mt-28">
            <Link
              href="/experiences"
              className="group text-ink decoration-rule hover:decoration-ink inline-flex items-baseline gap-3 font-serif text-3xl underline decoration-1 underline-offset-4 transition-colors sm:text-4xl"
            >
              {profile.experiencesLink.label}
              <ArrowIcon />
            </Link>
            <p className="text-muted mt-2">{profile.experiencesLink.teaser}</p>
          </div>
        )}

        {/* The way out. */}
        <div className="border-rule mt-16 border-t pt-10 md:mt-24 md:pt-14">
          <p className="text-ink max-w-3xl font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl">
            {profile.closing.before}{" "}
            <LinkedInLink placement="home" variant="prose">
              {profile.closing.link}
            </LinkedInLink>{" "}
            {profile.closing.after}
          </p>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

/** How many grid rows a sketch beside the text spans: one per paragraph. */
const rowSpan: Record<number, string> = {
  1: "lg:row-span-1",
  2: "lg:row-span-2",
  3: "lg:row-span-3",
};

/**
 * One part of the text: a large line, the paragraphs and a sketch.
 *
 * On a wide screen a "beside" sketch sits in a column to the right of the
 * paragraphs. On a narrow one it comes after the first paragraph. A "below"
 * sketch always follows the text and is as wide as the text column.
 */
function StorySection({ section }: { section: Section }) {
  const headingId = `section-${section.sketch}`;
  const beside = section.sketchPlacement === "beside";
  const sketchAfter = beside ? 0 : section.paragraphs.length - 1;

  return (
    <section
      aria-labelledby={headingId}
      className="border-rule mt-16 grid grid-cols-1 gap-x-12 gap-y-6 border-t pt-10 md:mt-24 md:pt-14 lg:grid-cols-[minmax(0,1fr)_20rem]"
    >
      <h2
        id={headingId}
        className="text-ink mb-2 font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl lg:col-span-2"
      >
        {section.pull}
      </h2>
      {section.paragraphs.map((paragraph, i) => (
        <Fragment key={paragraph}>
          <p className="max-w-2xl text-xl leading-relaxed text-pretty lg:col-start-1">
            {paragraph}
          </p>
          {i === sketchAfter && (
            <figure
              className={
                beside
                  ? `ring-rule my-2 max-w-sm self-start rounded-sm bg-white p-3 shadow-sm ring-1 lg:col-start-2 lg:row-start-2 lg:my-0 ${rowSpan[section.paragraphs.length]}`
                  : "ring-rule mt-4 max-w-2xl rounded-sm bg-white p-2 shadow-sm ring-1 sm:p-6 lg:col-start-1"
              }
            >
              <Sketch name={section.sketch} className="h-auto w-full" />
            </figure>
          )}
        </Fragment>
      ))}
    </section>
  );
}
