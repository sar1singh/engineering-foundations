import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">
            <Link href="/projects">Work</Link> / {project.type}
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.summary}</p>
          <p className="index">
            {project.year} · {project.stack.join(" · ")}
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

          <div style={{ marginTop: 48 }}>
            <p className="index">Outcomes</p>
            <h2>What the work produced</h2>
            <ul className="stack" style={{ marginTop: 16 }}>
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </div>

          <div className="actions" style={{ marginTop: 40 }}>
            <Link className="btn alt" href="/architecture">How I approach systems</Link>
            <Link className="btn alt" href="/projects">All projects</Link>
          </div>
        </div>
      </section>
    </>
  );
}
