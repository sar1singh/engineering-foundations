import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getProject } from "@/lib/content";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function ProjectDetail({
  params,
  indexHref,
  indexLabel,
}: {
  params: Promise<{ slug: string }>;
  indexHref: string;
  indexLabel: string;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">
            <Link href={indexHref}>{indexLabel}</Link> / {project.evidence}
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.summary}</p>
          <p className="index">
            {project.year} · {project.stack.join(" · ")} · {project.evidence}
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Problem</p>
              <h2>What has to be true</h2>
              <p className="prose">{project.problem}</p>
            </div>
            <div>
              <p className="index">Approach</p>
              <h2>How it was modelled</h2>
              <p className="prose">{project.approach}</p>
            </div>
          </div>

          <div className="evidence">
            <strong>{project.evidence}</strong>
            <p>{project.evidenceNote}</p>
            <p className="evidence-provenance">{project.provenance}</p>
          </div>

          <div style={{ marginTop: 48 }}>
            <p className="index">Design choices</p>
            <h2>What the exercise covers</h2>
            <ul className="stack" style={{ marginTop: 16 }}>
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>

          <div className="actions" style={{ marginTop: 40 }}>
            <Link className="btn alt" href="/architecture">
              How I approach systems
            </Link>
            <Link className="btn alt" href={indexHref}>
              All {indexLabel.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}