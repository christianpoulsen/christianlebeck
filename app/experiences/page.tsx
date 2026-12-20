import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkedInLink } from "@/components/LinkedInLink";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { publishedExperiences } from "@/content/experiences";
import { profile } from "@/content/profile";

const description =
  "A few moments from Christian Lebeck’s work: decisions, guesses and changes of mind that rarely make it onto a CV.";

export const metadata: Metadata = {
  title: `Selected experiences | ${profile.name}`,
  description,
  alternates: { canonical: "/experiences" },
  openGraph: {
    title: `Selected experiences | ${profile.name}`,
    description,
    // Reuse the site's typographic link preview.
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function Experiences() {
  // Hidden until at least one story is in Christian\'s own words.
  if (publishedExperiences.length === 0) notFound();

  return (
    <>
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl pt-8 md:pt-16">
          <h1 className="text-ink font-serif text-5xl leading-none tracking-tight sm:text-6xl">
            Selected experiences
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-pretty">
            A few moments from my work that rarely make it onto a CV. For titles
            and dates, see{" "}
            <LinkedInLink placement="experiences-intro">LinkedIn</LinkedInLink>.
          </p>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {publishedExperiences.map((story) => (
            <article
              key={story.slug}
              id={story.slug}
              aria-labelledby={`${story.slug}-title`}
              className="border-ink grid gap-4 border-t pt-6 md:grid-cols-[14rem_1fr] md:gap-12"
            >
              <p className="text-muted text-sm md:pt-3">{story.setting}</p>
              <div className="max-w-2xl">
                <h2
                  id={`${story.slug}-title`}
                  className="text-ink font-serif text-4xl leading-tight tracking-tight text-balance"
                >
                  {story.title}
                </h2>
                <div className="mt-6 space-y-5 text-lg leading-relaxed text-pretty">
                  {story.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <ul className="divide-rule border-rule mt-20 divide-y border-y md:mt-28">
          <li className="py-8">
            <p className="text-ink font-serif text-3xl sm:text-4xl">
              <LinkedInLink placement="experiences" variant="prose">
                {profile.closing.link}
              </LinkedInLink>
            </p>
          </li>
          <li className="py-8">
            <Link
              href="/"
              className="text-ink decoration-rule hover:decoration-ink font-medium underline decoration-1 underline-offset-4"
            >
              Back to the homepage
            </Link>
          </li>
        </ul>
      </main>

      <SiteFooter />
    </>
  );
}
