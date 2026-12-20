"use client";

import { track } from "@vercel/analytics";
import { profile } from "@/content/profile";

type Props = {
  /** Where on the page the link sits, so analytics can tell them apart. */
  placement: string;
  /**
   * "prose" sits inside a sentence: it takes the sentence's type and has no
   * icon. It stays in one piece when the sentence wraps.
   */
  variant?: "inline" | "prose";
  className?: string;
  children: React.ReactNode;
};

/** Link to the LinkedIn profile. Clicks are tracked as the site's success metric. */
export function LinkedInLink({
  placement,
  variant = "inline",
  className = "",
  children,
}: Props) {
  const style = {
    inline: "inline-flex items-baseline gap-1.5 font-medium",
    // One box, so the focus outline is a single rectangle. As plain inline
    // text, balanced wrapping can move the hidden "opens in a new tab" text to
    // the next line, and the outline then draws a stray sliver there.
    prose: "inline-block",
  }[variant];
  return (
    <a
      href={profile.linkedInUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${style} text-ink decoration-rule hover:decoration-ink underline decoration-1 underline-offset-4 transition-colors ${className}`}
      onClick={() => track("LinkedIn click", { placement })}
    >
      {children}
      {variant === "inline" && <ExternalIcon />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Drawn as SVG so it renders the same in every browser and font. */
function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="size-[0.7em] shrink-0 self-center"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 2.5h6v6M9.5 2.5l-7 7" />
    </svg>
  );
}
