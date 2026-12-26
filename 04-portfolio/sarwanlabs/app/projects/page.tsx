import Link from "next/link";
import { projects } from "../../lib/content";

export default function ProjectsIndex() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Work</p>
          <h1>Projects, with the reasoning left in.</h1>
          <p className="lede">
            Six design exercises and reconstructed scenarios. Each one states what it covers and
            what evidence it does not have. No production deployments or measured results are claimed.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Index</p>
              <h2>Six exercises</h2>
            </div>
            <span className="index">06</span>
          </div>
          <div className="rows">
            {projects.map((project, index) => (
              <Link className="row" key={project.slug} href={`/projects/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">{project.year} · {project.evidence}</span>
                <span className="arr">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
