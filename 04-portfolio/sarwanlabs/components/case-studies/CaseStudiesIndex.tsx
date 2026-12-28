import Link from "next/link";
import { projects } from "@/lib/content";

type Variant = "case-studies" | "projects";

export default function CaseStudiesIndex({
  variant = "case-studies",
}: {
  variant?: Variant;
}) {
  const baseHref = variant === "projects" ? "/projects" : "/case-studies";
  const heading =
    variant === "projects"
      ? "Projects, with the reasoning left in."
      : "Case studies, with the reasoning left in.";
  const kicker = variant === "projects" ? "Work" : "Case studies";
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">{kicker}</p>
          <h1>{heading}</h1>
          <p className="lede">
            Six design exercises and reconstructed scenarios. Each one states what it covers and
            what evidence it does not have. No production deployments or measured results are
            claimed. The three featured records are the currently validated featured set; all
            six remain accessible.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Featured</p>
              <h2>Three currently validated</h2>
            </div>
            <span className="index">03</span>
          </div>
          <div className="rows">
            {featured.map((project, index) => (
              <Link className="row" key={project.slug} href={`${baseHref}/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">
                  {project.year} · {project.evidence}
                </span>
                <span className="arr">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Index</p>
              <h2>All six</h2>
            </div>
            <span className="index">06</span>
          </div>
          <div className="rows">
            {projects.map((project, index) => (
              <Link className="row" key={project.slug} href={`${baseHref}/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">
                  {project.year} · {project.evidence}
                </span>
                <span className="arr">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}