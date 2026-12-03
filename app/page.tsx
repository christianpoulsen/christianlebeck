import Image from "next/image";
import { LinkedInLink } from "@/components/LinkedInLink";
import { profile, type Case } from "@/content/profile";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.fullName,
    url: profile.siteUrl,
    image: profile.siteUrl + profile.photo.src,
    jobTitle: profile.headline,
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

      <header className="mx-auto flex max-w-6xl items-baseline justify-between px-4 py-6 sm:px-6">
        <span className="text-ink font-serif text-2xl">{profile.name}</span>
        <LinkedInLink placement="header">LinkedIn ↗</LinkedInLink>
      </header>

      <main>
        {/* Hero: who I am and what I'm called in for. */}
        <section className="mx-auto grid max-w-6xl items-end gap-10 px-4 pt-8 pb-20 sm:px-6 md:grid-cols-[1fr_20rem] md:gap-16 md:pt-16 md:pb-28 lg:grid-cols-[1fr_24rem]">
          <div>
            <p className="text-muted">
              {profile.headline} · {profile.location}
            </p>
            <h1 className="text-ink mt-5 font-serif text-6xl leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
              {profile.promise[0]} <em>{profile.promise[1]}</em>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty">
              {profile.intro}
            </p>
            <div className="mt-10">
              <LinkedInLink placement="hero" variant="button">
                Connect on LinkedIn ↗
              </LinkedInLink>
            </div>
          </div>
          <div className="bg-tone mx-auto aspect-[4/5] w-3/4 max-w-xs overflow-hidden md:w-full md:max-w-none">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              priority
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 20rem, 75vw"
              className="h-full w-full object-cover object-top pt-6"
            />
          </div>
        </section>

        {/* Proof: the same pattern, four times. */}
        <section
          aria-labelledby="work"
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
          <h2
            id="work"
            className="border-ink text-ink border-b pb-3 text-sm font-medium tracking-widest uppercase"
          >
            Selected work
          </h2>
          <ol className="divide-rule divide-y">
            {profile.cases.map((item) => (
              <CaseRow key={item.client + item.period} item={item} />
            ))}
          </ol>
        </section>

        {/* Where the pattern comes from */}
        <section
          aria-labelledby="story"
          className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 md:pt-32"
        >
          <h2
            id="story"
            className="border-ink text-ink border-b pb-3 text-sm font-medium tracking-widest uppercase"
          >
            Where it comes from
          </h2>
          <div className="mt-10 grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16 lg:grid-cols-[1fr_18rem]">
            <div className="text-ink max-w-3xl space-y-6 font-serif text-3xl leading-snug text-pretty sm:text-4xl sm:leading-tight">
              {profile.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <aside className="self-start md:pt-2">
              <h3 className="text-muted text-sm">The short version</h3>
              <ul className="mt-3 space-y-2">
                {profile.background.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-5">
                <LinkedInLink placement="background">
                  Full history on LinkedIn ↗
                </LinkedInLink>
              </p>
            </aside>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 md:pt-40 md:pb-32">
          <h2 className="text-ink font-serif text-5xl leading-none tracking-tight text-balance sm:text-7xl">
            Got something <em>nobody owns?</em>
          </h2>
          <p className="mt-6 max-w-md text-lg">
            Tell me about it on LinkedIn. That&apos;s the best way to reach me.
          </p>
          <div className="mt-10">
            <LinkedInLink placement="closing" variant="button">
              Message me on LinkedIn ↗
            </LinkedInLink>
          </div>
        </section>
      </main>

      <footer className="border-rule text-muted mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t px-4 py-8 text-sm sm:px-6">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
      </footer>
    </>
  );
}

function CaseRow({ item }: { item: Case }) {
  return (
    <li className="grid gap-4 py-10 sm:grid-cols-[11rem_1fr] sm:gap-10 md:py-12 lg:grid-cols-[14rem_1fr]">
      <div>
        <p className="text-ink font-serif text-7xl leading-none tracking-tight tabular-nums lg:text-8xl">
          {item.result}
        </p>
        <p className="text-muted mt-2 text-sm">{item.resultLabel}</p>
      </div>
      <div className="max-w-2xl sm:pt-2">
        <p className="text-muted text-sm">
          {item.client} · {item.role} · {item.period}
        </p>
        <p className="text-muted mt-4 text-xl leading-snug text-pretty sm:text-2xl">
          {item.context}
        </p>
        <p className="text-ink mt-2 text-xl leading-snug text-pretty sm:text-2xl">
          {item.outcome}
        </p>
      </div>
    </li>
  );
}
