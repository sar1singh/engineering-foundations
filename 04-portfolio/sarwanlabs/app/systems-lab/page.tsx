import Link from "next/link";
import ArchitectureMethod from "@/components/architecture-method";

export default function SystemsLab() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Systems Lab</p>
          <h1>A method for designing systems, not a simulator.</h1>
          <p className="lede">
            This is an honest architecture-method landing page. It describes how I scope,
            constrain, model, and verify a system. It is not an interactive topology, a mode
            selector, a fault injector, or a simulation, and it makes no performance claims.
          </p>
          <div className="actions">
            <Link className="btn" href="/architecture">
              Read the full method
            </Link>
            <Link className="btn alt" href="/case-studies">
              See case studies
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">What this is</p>
              <h2>A method and a reading path</h2>
              <p>
                The method is deliberately explicit: requirements, constraints, the data and API
                model, components, failure handling, trade-offs, and verification. Case studies
                follow the same path so a reader can challenge the decisions rather than trust a
                picture.
              </p>
            </div>
            <div>
              <p className="index">What this is not</p>
              <h2>No fake interactivity</h2>
              <p>
                There is no live topology editor, queue simulation, failure injection, or measured
                benchmark here. Any future lab interface will be labelled as a design exploration
                and will separate its controls, assumptions, and evidence from real results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Method</p>
              <h2>Seven steps, in order</h2>
            </div>
          </div>
          <ArchitectureMethod />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Rules</p>
              <h2>What I will not publish</h2>
              <p>
                Original or rebuilt scenarios only. No client names, internal documents, invented
                metrics, or production claims. Projections are labelled as projections. Unverified
                claims stay out.
              </p>
              <ul className="stack">
                <li>Original scenarios only</li>
                <li>No invented metrics</li>
                <li>Assumptions labelled</li>
                <li>Rejected options recorded</li>
              </ul>
            </div>
            <div>
              <p className="index">Evidence</p>
              <h2>Every record states its limit</h2>
              <p>
                Projects carry provenance and an explicit evidence note. The current records are
                design exercises or reconstructed educational scenarios; none claims deployment,
                tests, or measured results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="index">Next</p>
          <h2>See the method applied</h2>
          <p>
            Case studies show the path from problem to evidence, including the parts that were
            simpler than expected. The compatibility project routes remain available.
          </p>
          <div className="actions">
            <Link className="btn" href="/case-studies">
              Case studies
            </Link>
            <Link className="btn alt" href="/projects">
              Projects (compatibility)
            </Link>
            <Link className="btn alt" href="/about">
              About
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}