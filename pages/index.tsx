import { GetStaticPropsContext, InferGetStaticPropsType } from "next";
import { createClient } from "../prismicio";
import { Page } from "../components/Page";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, PrismicText } from "@prismicio/react";
import { Heading } from "../components/Heading";
import { Bounded } from "../components/Bounded";
import { ProjectPreview } from "../components/ProjectPreview";
import { linkedInUrl, siteName, siteUrl } from "../site";

export const getStaticProps = async ({
  previewData,
}: GetStaticPropsContext) => {
  const client = createClient({ previewData });
  const home = await client.getSingle("home");
  const projects = await client.getAllByType("project", {
    orderings: {
      field: "my.project.endDate",
      direction: "desc",
    },
  });

  return {
    props: { home, projects },
  };
};

type HomePageProps = InferGetStaticPropsType<typeof getStaticProps>;

const HomePage: React.FC<HomePageProps> = ({ home, projects }) => {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteName,
    url: siteUrl,
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Netlight" },
    address: { "@type": "PostalAddress", addressLocality: "Copenhagen" },
    sameAs: [linkedInUrl],
  };

  return (
    <Page image={shareImageUrl(home.data.heroImage.url)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero home={home} />

      <div className="min-h-[75vh]">
        <Bounded as="section" size="widest">
          <Heading as="h2" className="mb-5">
            Projects
          </Heading>
          <p className="mb-10">
            I like to try new things and gain different experiences. Check out
            some of the last projects, that I&apos;ve dedicated my time to.
          </p>

          <div className="flex flex-col flex-wrap justify-between gap-x-2 gap-y-6 md:flex-row">
            {projects.map((project) => (
              <ProjectPreview key={project.id} project={project} />
            ))}
          </div>
        </Bounded>
      </div>
    </Page>
  );
};

const Hero: React.FC<Pick<HomePageProps, "home">> = ({ home }) => {
  return (
    <Bounded
      as="section"
      size="widest"
      noYPadding
      className="px-4 md:h-[calc(100vh-60px)]"
      innerClassName="h-full flex md:flex-row md:gap-0 gap-10 flex-col"
    >
      <div className="flex w-full flex-col pt-3 align-baseline md:w-1/2 md:pt-36 md:pr-12">
        <Heading as="h2">
          <PrismicText field={home.data.heroTitle} />
        </Heading>

        <div className="mt-6">
          <PrismicRichText field={home.data.heroText} />
        </div>
      </div>

      <div className="flex w-full items-end md:max-h-full md:w-1/2 md:pl-12">
        <PrismicNextImage
          className="max-h-full max-w-full object-contain"
          field={home.data.heroImage}
          priority
        />
      </div>

      <div className="absolute bottom-0 left-[calc(50%-6px)] hidden text-2xl md:block">
        ↓
      </div>
    </Bounded>
  );
};

export default HomePage;

/** Crop a Prismic (imgix) image to the 1200x630 size used for link previews. */
const shareImageUrl = (url: string | null | undefined) => {
  if (!url) return undefined;
  const image = new URL(url);
  image.searchParams.set("w", "1200");
  image.searchParams.set("h", "630");
  image.searchParams.set("fit", "crop");
  image.searchParams.set("crop", "faces");
  return image.toString();
};
