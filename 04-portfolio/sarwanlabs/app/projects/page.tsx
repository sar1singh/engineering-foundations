import Link from "next/link";
import { projects } from "../../lib/content";

export default function ProjectsIndex() {
  const demos = projects.filter((p) => p.type === "Micro-demo");
  const cases = projects.filter((p) => p.type === "Case study");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Work</p>
          <h1>Projects, with the reasoning left in.</h1>
          <p className="lede">
            Small demos that isolate a problem, and case studies that show a system across several
            decisions. Client names are withheld; scenarios are original or rebuilt.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Micro-demos</p>
              <h2>One problem, isolated</h2>
            </div>
            <span className="index">{String(demos.length).padStart(2, "0")}</span>
          </div>
          <div className="rows">
            {demos.map((project, index) => (
              <Link className="row" key={project.slug} href={`/projects/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">{project.year}</span>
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
              <p className="index">Case studies</p>
              <h2>A system across several decisions</h2>
            </div>
            <span className="index">{String(cases.length).padStart(2, "0")}</span>
          </div>
          <div className="rows">
            {cases.map((project, index) => (
              <Link className="row" key={project.slug} href={`/projects/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">{project.year}</span>
                <span className="arr">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
