import Link from "next/link";
import { experience } from "../../lib/content";

export default function Resume() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Resume</p>
          <h1>A short CV, and the full PDF.</h1>
          <p className="lede">
            Lead software engineer moving toward solution architecture. About a decade in backend and
            distributed systems, with a focus on AWS, TypeScript/Node, and reliability.
          </p>
          <div className="actions">
            <a className="btn" href="/resume.pdf" download>Download PDF (A4)</a>
            <Link className="btn alt" href="/contact">Get in touch</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Profile</p>
              <h2>What to know</h2>
              <p>
                I design and build backend platforms that have to stay correct under load and failures.
                My work spans API contracts, event-driven integration, data modelling, and the tooling
                that makes a system observable.
              </p>

              <p className="index" style={{ marginTop: 32 }}>Skills</p>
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
              <p className="index">Experience</p>
              <h2>Selected roles</h2>
              <div className="timeline">
                {experience.map((role) => (
                  <article className="job" key={role.title}>
                    <span className="when">{role.when}</span>
                    <div>
                      <h3>{role.title}</h3>
                      <p>{role.detail}</p>
                    </div>
                  </article>
                ))}
              </div>

              <p className="index" style={{ marginTop: 32 }}>Contact</p>
              <p>
                Through the{" "}
                <Link href="/contact">contact page</Link> or the{" "}
                <a href="https://github.com/sar1singh">GitHub profile</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
