import Link from "next/link";
import { LinkedInLink } from "@/components/LinkedInLink";
import { ArrowIcon, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { WorkshopSketch } from "@/components/WorkshopSketch";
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

        {/* Something I'm curious about, and a sketch of it. */}
        <section
          aria-labelledby="curiosity"
          className="mt-20 grid grid-cols-1 items-center gap-8 md:mt-28 md:grid-cols-[19rem_1fr] md:gap-12"
        >
          <div>
            <h2
              id="curiosity"
              className="text-ink font-serif text-4xl leading-tight tracking-tight text-balance"
            >
              {profile.curiosity.question}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty">
              {profile.curiosity.text}
            </p>
          </div>
          <figure className="ring-rule rounded-sm bg-white p-2 shadow-sm ring-1 sm:p-8">
            <WorkshopSketch className="h-auto w-full" />
          </figure>
        </section>

        {/* Where to go next: the stories on this site, then LinkedIn. */}
        <ul className="divide-rule border-rule mt-20 divide-y border-y md:mt-28">
          <li className="py-8">
            <Link
              href="/experiences"
              className="group text-ink decoration-rule hover:decoration-ink inline-flex items-baseline gap-3 font-serif text-3xl underline decoration-1 underline-offset-4 transition-colors sm:text-4xl"
            >
              {profile.experiencesLink.label}
              <ArrowIcon />
            </Link>
            <p className="text-muted mt-2">{profile.experiencesLink.teaser}</p>
          </li>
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
