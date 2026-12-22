import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import { Preview } from "@/components/preview";
import { Gallery } from "@/components/ui";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return {
    title: p?.name,
    description: p?.description,
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: `/projects/${slug}` } }
      : {}),
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="case">
      <Link href="/#projects">← Return to projects</Link>
      <p className="eyebrow">
        {p.category} / {p.stage}
      </p>
      <h1>{p.name}</h1>
      <h2>{p.problem}</h2>
      <p className="intro">{p.description}</p>
      <Gallery>
        <Preview slug={p.slug} />
      </Gallery>
      <div className="case-columns">
        <div>
          <h2>How it would work</h2>
          <p>{p.scenario}</p>
          <ol className="case-steps">
            {p.steps.map(({ title, detail }) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Who it serves</h2>
          <p>{p.users}</p>
          <h2>What the design proposes</h2>
          <p>{p.intent}</p>
          <h2>Scope &amp; open questions</h2>
          <p>{p.scope}</p>
        </div>
      </div>
      <Link className="project-link" href={`/projects/${next.slug}`}>
        Next project: {next.name} ↗
      </Link>
    </article>
  );
}
