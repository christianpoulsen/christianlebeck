import Head from "next/head";
import { useRouter } from "next/router";
import { FunctionComponent, PropsWithChildren } from "react";
import { defaultDescription, siteName, siteUrl } from "../site";
import { Navigation } from "./Navigation";

interface PageProps extends PropsWithChildren {
  /** Page-specific title. The site name is appended automatically. */
  title?: string;
  description?: string;
  /** Absolute URL of the image shown when the page is shared. */
  image?: string;
}

export const Page: FunctionComponent<PageProps> = ({
  title,
  description = defaultDescription,
  image,
  children,
}) => {
  const { asPath } = useRouter();
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const url = siteUrl + (asPath === "/" ? "" : asPath.split(/[?#]/)[0]);

  return (
    <div className="m-0 h-full w-full p-0 text-slate-700">
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        {image && <meta property="og:image" content={image} />}
        <meta
          name="twitter:card"
          content={image ? "summary_large_image" : "summary"}
        />

        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>

      <Navigation />

      <main className="flex grow flex-col">{children}</main>
    </div>
  );
};
