import Image from "next/image";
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
    image: profile.siteUrl + profile.photo.src,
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
        {/* A plain introduction and a face. */}
        <section className="grid grid-cols-1 items-center gap-10 pt-8 md:grid-cols-[1fr_18rem] md:gap-16 md:pt-16">
          <div>
            <h1 className="text-ink font-serif text-6xl leading-none tracking-tight sm:text-7xl">
              {profile.greeting}
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-pretty">
              {profile.intro}
            </p>
          </div>
          <div className="bg-tone aspect-[4/5] w-2/3 max-w-[16rem] overflow-hidden md:w-full md:max-w-none">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority
              sizes="(min-width: 768px) 18rem, 66vw"
              className="h-full w-full object-cover object-top pt-5"
            />
          </div>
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
              Titles, dates and a way to get in touch.
            </p>
          </li>
        </ul>
      </main>

      <SiteFooter />
    </>
  );
}
