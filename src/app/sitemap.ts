import { projects } from "@/data/projects";
export default function sitemap() {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  return url
    ? ["", ...projects.map((p) => "/projects/" + p.slug)].map((path) => ({
        url: url + path,
      }))
    : [];
}
