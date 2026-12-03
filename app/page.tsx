import Image from "next/image";
import { LinkedInLink } from "@/components/LinkedInLink";
import { profile, type Work } from "@/content/profile";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.fullName,
    url: profile.siteUrl,
    image: profile.siteUrl + profile.photo.src,
    jobTitle: profile.headline,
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
        {/* Hero: who I am, in one look. */}
        <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 pt-6 pb-16 sm:px-6 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-16 md:pt-12 md:pb-24">
          <div>
            <p className="text-sm font-medium tracking-wide text-slate-500 uppercase">
              {profile.headline} · {profile.location}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">
              {profile.tagline}
            </h1>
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

        {/* Selected work */}
        <section aria-labelledby="work" className="bg-slate-50 py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2
              id="work"
              className="text-2xl font-semibold tracking-tight text-slate-900"
            >
              Selected work
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {profile.work.map((work) => (
                <WorkCard key={work.client + work.title} work={work} />
              ))}
            </div>
          </div>
        </section>

        {/* How I got here: the story, the lesson, then the timeline */}
        <section
          aria-labelledby="story"
          className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24"
        >
          <h2
            id="story"
            className="text-2xl font-semibold tracking-tight text-slate-900"
          >
            How I got here
          </h2>
          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_20rem] md:gap-16">
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-pretty">
              {profile.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <figure className="self-start border-l-2 border-slate-900 pl-5">
              <blockquote className="text-xl font-medium tracking-tight text-balance text-slate-900">
                &ldquo;{profile.story.lesson}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-slate-500">
                {profile.story.lessonSource}
              </figcaption>
            </figure>
          </div>

          <h3 className="mt-14 text-sm font-medium tracking-wide text-slate-500 uppercase">
            Experience
          </h3>
          <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {profile.experience.map((role) => (
              <li
                key={role.company + role.period}
                className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <span className="text-sm text-slate-500 tabular-nums">
                  {role.period}
                </span>
                <div>
                  <p className="font-medium text-slate-900">
                    {role.title}, {role.company}
                  </p>
                  {role.summary && <p className="mt-1">{role.summary}</p>}
                </div>
              </li>
            ))}
          </ol>

          <h3 className="mt-12 text-sm font-medium tracking-wide text-slate-500 uppercase">
            Education
          </h3>
          <ul className="mt-3 space-y-1">
            {profile.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Closing call to action */}
        <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 md:pb-28">
          <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center text-slate-300 sm:px-12">
            <h2 className="text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
              Working on something similar?
            </h2>
            <p className="mx-auto mt-3 max-w-md">
              The best way to reach me is on LinkedIn. Send me a message and
              tell me what you&apos;re building.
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

function WorkCard({ work }: { work: Work }) {
  return (
    <article className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
      <p className="text-sm text-slate-500">
        {work.client} · {work.period}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-slate-900">
        {work.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-slate-600">{work.role}</p>
      <p className="mt-3 leading-relaxed">{work.summary}</p>
      <ul
        className="mt-auto flex flex-wrap gap-2 pt-5"
        aria-label="Focus areas"
      >
        {work.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
