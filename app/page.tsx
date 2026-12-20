import Link from "next/link";
import { LinkedInLink } from "@/components/LinkedInLink";
import { ArrowIcon, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WorkshopSketch } from "@/components/WorkshopSketch";
import { publishedExperiences } from "@/content/experiences";
import { profile } from "@/content/profile";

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
            {profile.greeting}
          </h1>
          <div className="mt-10 max-w-2xl space-y-6 text-xl leading-relaxed text-pretty">
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* His wish to think and show like a designer, then the sketch. */}
        <figure className="ring-rule mt-12 max-w-3xl rounded-sm bg-white p-2 shadow-sm ring-1 sm:p-8 md:mt-16">
          <WorkshopSketch className="h-auto w-full" />
        </figure>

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
        <p className="text-ink mt-20 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl md:mt-28">
          {profile.closing.before}{" "}
          <LinkedInLink placement="home" variant="prose">
            {profile.closing.link}
          </LinkedInLink>{" "}
          {profile.closing.after}
        </p>
      </main>

      <SiteFooter />
    </>
  );
}
