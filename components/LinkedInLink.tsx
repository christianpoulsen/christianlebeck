"use client";

import { track } from "@vercel/analytics";
import { profile } from "@/content/profile";

type Props = {
  /** Where on the page the link sits, so analytics can tell them apart. */
  placement: string;
  variant?: "button" | "inverted" | "text";
  children: React.ReactNode;
};

/** Link to the LinkedIn profile. Clicks are tracked as the site's success metric. */
export function LinkedInLink({ placement, variant = "text", children }: Props) {
  const button =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
  const className = {
    button: `${button} bg-slate-900 text-white hover:bg-slate-700 focus-visible:outline-slate-900`,
    inverted: `${button} bg-white text-slate-900 hover:bg-slate-200 focus-visible:outline-white`,
    text: "font-medium text-slate-900 underline-offset-4 hover:underline",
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
