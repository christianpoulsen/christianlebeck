import { GetServerSideProps } from "next";
import * as prismicH from "@prismicio/helpers";
import { createClient } from "../prismicio";
import { siteUrl } from "../site";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const client = createClient();
  const projects = await client.getAllByType("project");

  const paths = [
    "/",
    ...projects
      .filter((project) => project.data.show)
      .map((project) => prismicH.asLink(project)),
  ];

  const urls = paths
    .map(
      (path) => `  <url><loc>${siteUrl}${path === "/" ? "" : path}</loc></url>`
    )
    .join("\n");

  res.setHeader("Content-Type", "application/xml");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate"
  );
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
  res.end();

  return { props: {} };
};

const Sitemap = () => null;
export default Sitemap;
