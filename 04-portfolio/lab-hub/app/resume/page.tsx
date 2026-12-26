import Link from "next/link";

export default function Resume() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Resume</h1>
          <p>
            Lead software engineer moving toward solution architecture. 10+ years in backend and
            distributed systems, with a focus on AWS, TypeScript/Node, and reliability.
          </p>
          <div className="actions">
            <a className="btn" href="/resume.pdf" download>Download PDF (A4)</a>
            <Link className="btn alt" href="/contact">Get in touch</Link>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Profile</h2>
              <p>
                I design and build backend platforms that have to stay correct under load and failures.
                My work spans API contracts, event-driven integration, data modelling, and the
                operational tooling that makes a system observable.
              </p>

              <h2>Core skills</h2>
              <ul className="stack">
                <li>TypeScript</li>
                <li>Node.js</li>
                <li>AWS</li>
                <li>System design</li>
                <li>Data modelling</li>
                <li>Event-driven architecture</li>
                <li>Observability</li>
                <li>Infrastructure as code</li>
              </ul>
            </div>

            <div>
              <h2>How I approach a role</h2>
              <p>
                I start from the business constraint and the failure modes, then choose the simplest
                architecture that meets them. I document decisions so the next engineer can challenge
                them rather than redo them.
              </p>

              <h2>Currently</h2>
              <p>
                Building SarwanLabs (public engineering case studies and labs) and EngineeringOS (a
                learning and career-readiness system).
              </p>

              <h2>Contact</h2>
              <p>
                Best reached through the{" "}
                <a href="https://github.com/sar1singh">GitHub profile</a> or the form on the{" "}
                <Link href="/contact">contact</Link> page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
