import Link from "next/link";
import { HandwrittenLebeck } from "@/components/HandwrittenLebeck";
import { LinkedInLink } from "@/components/LinkedInLink";
import { profile } from "@/content/profile";

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-5xl items-baseline justify-between gap-4 px-4 py-6 sm:px-6">
      <Link href="/" className="text-ink font-serif text-2xl">
        {profile.firstName} <HandwrittenLebeck />
      </Link>
      <LinkedInLink placement="header" className="text-sm">
        LinkedIn
      </LinkedInLink>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 max-w-5xl px-4 sm:px-6 md:mt-32">
      <div className="border-rule text-muted flex flex-wrap justify-between gap-2 border-t py-8 text-sm">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}

/** A plain arrow for on-site links, drawn as SVG so it renders everywhere. */
export function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 12"
      aria-hidden="true"
      className="h-[0.6em] w-[0.8em] shrink-0 self-center transition-transform group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" />
    </svg>
  );
}
