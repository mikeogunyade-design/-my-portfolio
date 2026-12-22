import Link from "next/link";
export default function NotFound() {
  return (
    <section className="case">
      <p className="eyebrow">MTO / 404</p>
      <h1>An unwritten page.</h1>
      <p>This address does not lead to a project.</p>
      <Link href="/">Return home ↗</Link>
    </section>
  );
}
