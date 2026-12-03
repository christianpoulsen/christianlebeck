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

      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <span className="font-semibold tracking-tight text-slate-900">
          {profile.name}
        </span>
        <LinkedInLink placement="header">LinkedIn ↗</LinkedInLink>
      </header>

      <main>
        {/* Hero: confirm who I am, and what I'm called in for. */}
        <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 pt-6 pb-16 sm:px-6 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-16 md:pt-12 md:pb-24">
          <div>
            <p className="text-sm font-medium tracking-wide text-slate-500 uppercase">
              {profile.headline} · {profile.location}
            </p>
            <h1 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-5xl font-semibold tracking-tight text-balance text-slate-900 sm:text-6xl">
              {profile.promise}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
              {profile.intro}
            </p>
            <div className="mt-8">
              <LinkedInLink placement="hero" variant="button">
                Connect on LinkedIn ↗
              </LinkedInLink>
            </div>
          </div>
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            priority
            sizes="(min-width: 768px) 22rem, 70vw"
            className="mx-auto w-2/3 max-w-xs md:w-full md:max-w-none"
          />
        </section>

        {/* Proof: the same pattern, four times. */}
        <section aria-labelledby="work" className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2
              id="work"
              className="text-2xl font-semibold tracking-tight text-balance text-slate-900 sm:text-3xl"
            >
              What I walked into, and what I left behind
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {profile.cases.map((item) => (
                <CaseCard key={item.client + item.title} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Where the pattern comes from */}
        <section
          aria-labelledby="story"
          className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24"
        >
          <div className="grid gap-12 md:grid-cols-[1fr_19rem] md:gap-16">
            <div>
              <h2
                id="story"
                className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
              >
                Where it comes from
              </h2>
              <div className="mt-6 max-w-2xl space-y-5 text-xl leading-relaxed text-pretty text-slate-800">
                {profile.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <aside className="self-end border-t border-slate-200 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <h3 className="text-sm font-medium tracking-wide text-slate-500 uppercase">
                The short version
              </h3>
              <ul className="mt-3 space-y-1.5 text-slate-700">
                {profile.background.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm">
                <LinkedInLink placement="background">
                  Full history on LinkedIn ↗
                </LinkedInLink>
              </p>
            </aside>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 md:pb-28">
          <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center text-slate-300 sm:px-12">
            <h2 className="text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
              Got something nobody owns?
            </h2>
            <p className="mx-auto mt-3 max-w-md">
              Tell me about it on LinkedIn. That&apos;s the best way to reach
              me.
            </p>
            <div className="mt-8">
              <LinkedInLink placement="closing" variant="inverted">
                Message me on LinkedIn ↗
              </LinkedInLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 border-t border-slate-200 px-4 py-8 text-sm text-slate-500 sm:px-6">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
      </footer>
    </>
  );
}

function CaseCard({ item }: { item: Case }) {
  return (
    <article className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
      <p className="text-sm text-slate-500">
        {item.client} · {item.period}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-slate-900">
        {item.title}
      </h3>
      <p className="text-sm text-slate-500">{item.role}</p>

      <div className="mt-6 border-l-2 border-slate-200 pl-4">
        <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
          Walked into
        </p>
        <p className="mt-1 leading-relaxed text-slate-500">{item.before}</p>
      </div>

      <div className="border-accent mt-5 border-l-2 pl-4">
        <p className="text-accent text-xs font-medium tracking-wide uppercase">
          Left behind
        </p>
        <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {item.result}
        </p>
        <p className="mt-1 leading-relaxed text-slate-800">{item.after}</p>
      </div>
    </article>
  );
}
