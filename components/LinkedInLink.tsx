"use client";

import { track } from "@vercel/analytics";
import { profile } from "@/content/profile";

type Props = {
  /** Where on the page the link sits, so analytics can tell them apart. */
  placement: string;
  variant?: "button" | "text";
  children: React.ReactNode;
};

/** Link to the LinkedIn profile. Clicks are tracked as the site's success metric. */
export function LinkedInLink({ placement, variant = "text", children }: Props) {
  const className = {
    button:
      "inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-medium text-paper transition-colors hover:bg-ink/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
    text: "font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  }[variant];

  return (
    <a
      href={profile.linkedInUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("LinkedIn click", { placement })}
    >
      {children}
    </a>
  );
}
