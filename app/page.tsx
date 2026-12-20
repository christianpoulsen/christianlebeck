import Link from "next/link";
import { LinkedInLink } from "@/components/LinkedInLink";
import { ArrowIcon, SiteFooter, SiteHeader } from "@/components/SiteChrome";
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
        {/* A plain introduction. */}
        <section className="pt-12 md:pt-24">
          <h1 className="text-ink font-serif text-6xl leading-none tracking-tight sm:text-8xl">
            {profile.greeting}
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
            {profile.intro}
          </p>
        </section>

        {/* Something I'm curious about. */}
        <section
          aria-labelledby="curiosity"
          className="mt-20 max-w-2xl md:mt-28"
        >
          <h2
            id="curiosity"
            className="text-ink font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl"
          >
            {profile.curiosity.question}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty sm:text-xl sm:leading-relaxed">
            {profile.curiosity.text}
          </p>
        </section>

        {/* Where to go next: the stories (once any are published), then LinkedIn. */}
        <ul className="divide-rule border-rule mt-20 divide-y border-y md:mt-28">
          {publishedExperiences.length > 0 && (
            <li className="py-8">
              <Link
                href="/experiences"
                className="group text-ink decoration-rule hover:decoration-ink inline-flex items-baseline gap-3 font-serif text-3xl underline decoration-1 underline-offset-4 transition-colors sm:text-4xl"
              >
                {profile.experiencesLink.label}
                <ArrowIcon />
              </Link>
              <p className="text-muted mt-2">
                {profile.experiencesLink.teaser}
              </p>
            </li>
          )}
          <li className="py-8">
            <LinkedInLink placement="home" variant="large">
              Find me on LinkedIn
            </LinkedInLink>
            <p className="text-muted mt-2">
              My work history, and the easiest way to reach me.
            </p>
          </li>
        </ul>
      </main>

      <SiteFooter />
    </>
  );
}
