import Link from "next/link";

export default function About() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>About</h1>
          <p>
            Software architect and lead engineer with 10+ years in backend and distributed systems. Most
            of my work has been in TypeScript/Node on AWS: APIs, event-driven pipelines, and the
            operational glue that keeps them running.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <h2>What I focus on</h2>
              <p>
                System design and HLD, AWS architecture, data modelling, and the trade-offs between
                cost, reliability, and delivery speed. I care more about a defensible decision than a
                diagram that looks complete.
              </p>
              <p>
                Recently: architecture documentation, hands-on AWS labs, and a learning system that
                turns a syllabus into a daily recommendation.
              </p>
            </div>
            <div>
              <h2>How I work</h2>
              <p>
                Requirements first, then capacity, then the data and API model, then components. Every
                significant choice gets a short record: context, decision, trade-off, rejected option.
              </p>
              <p>
                I publish original, NDA-safe scenarios. Client names, internal material, and unmeasured
                claims stay out.
              </p>
            </div>
          </div>

          <h2 style={{ marginTop: 48 }}>Focus areas</h2>
          <ul className="stack">
            <li>System design / HLD</li>
            <li>AWS architecture</li>
            <li>Node.js &amp; TypeScript</li>
            <li>Distributed systems</li>
            <li>Data modelling</li>
            <li>Reliability &amp; observability</li>
            <li>GenAI architecture</li>
            <li>Technical communication</li>
          </ul>

          <div className="actions" style={{ marginTop: 32 }}>
            <Link className="btn" href="/work">See work</Link>
            <Link className="btn alt" href="/resume">Resume</Link>
          </div>
        </div>
      </section>
    </>
  );
}
