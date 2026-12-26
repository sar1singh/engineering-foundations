import Link from "next/link";

export default function About() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">About</p>
          <h1>Software architect, usually with distributed systems in the room.</h1>
          <p className="lede">
            I have spent roughly a decade building and leading backend work in TypeScript/Node and
            AWS. My strength is turning a vague business problem into a set of explicit boundaries,
            contracts, and failure paths — then defending the choices when someone asks what we gave up.
          </p>
          <div className="actions">
            <Link className="btn" href="/projects">See the work</Link>
            <Link className="btn alt" href="/experience">Experience</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Focus</p>
              <h2>What I work on</h2>
            </div>
          </div>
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
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">How I work</p>
              <h2>Plain constraints first</h2>
              <p>
                I start with the business constraint and the failure modes, then choose the simplest
                architecture that meets them. Requirements, capacity, data and API model, components,
                trade-offs — in that order, because each one changes the next.
              </p>
              <p>
                I document decisions so they can be challenged. A short ADR with a rejected alternative
                is often more useful than a long design doc that nobody returns to.
              </p>
            </div>
            <div>
              <p className="index">What I care about</p>
              <h2>Evidence over adjectives</h2>
              <p>
                I prefer measured behaviour to confident claims. Where a number is a projection, I label
                it. Where a scenario is confidential, I rebuild it. Where something is not ready, I say
                so.
              </p>
              <p>
                This site publishes only original, NDA-safe material. Client names and internal
                documents are not part of the publication.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="index">Currently</p>
          <h2>What I am building now</h2>
          <div className="grid-3" style={{ marginTop: 24 }}>
            <div>
              <h3>SarwanLabs</h3>
              <p>This site: case studies, engineering notes, and a consistent architecture narrative.</p>
            </div>
            <div>
              <h3>EngineeringOS</h3>
              <p>A local learning and career-readiness system that turns a syllabus into a daily recommendation.</p>
            </div>
            <div>
              <h3>Evidence loop</h3>
              <p>Turning work into short, defensible write-ups: problem, decision, trade-off, evidence.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
