import Link from "next/link";

const method = [
  "Requirements and scope — separate must-haves from nice-to-haves before drawing anything.",
  "Capacity and constraints — scale, latency, budget, deadlines, and the team that will operate it.",
  "Data and API model — the invariants that must hold, and the contracts that protect them.",
  "Components and selection — the simplest option that fits; justify anything exotic.",
  "Failure handling — retries, queues, dead letters, recovery, and who is paged.",
  "Trade-offs and ADRs — what we give up, why, and which alternative was rejected.",
  "Verification — a test, a load run, or a measurable check that would catch a bad decision.",
];

export default function Architecture() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Architecture</p>
          <h1>A defensible system is a sequence of decisions, not a picture.</h1>
          <p className="lede">
            This is the method I use, and the structure of the case studies on this site. The goal is
            a design someone can challenge, not one that only looks complete.
          </p>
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
          <ol className="method">
            {method.map((item, index) => (
              <li key={item}>
                <div>
                  <strong>Step {index + 1}</strong>
                  <p>{item}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Reading a case study</p>
              <h2>Same path every time</h2>
              <p>
                Each case study follows the same path: problem, functional and non-functional
                requirements, the chosen model, components, failure behaviour, trade-offs, and
                evidence. If a section is short, it is because the answer was simple — not because it
                was skipped.
              </p>
            </div>
            <div>
              <p className="index">Rules</p>
              <h2>What I will not publish</h2>
              <p>
                Original or rebuilt scenarios only. No client names, internal documents, or invented
                metrics. Projections are labelled as projections. Unverified claims stay out.
              </p>
              <ul className="stack">
                <li>Original scenarios only</li>
                <li>No invented metrics</li>
                <li>Assumptions labelled</li>
                <li>Rejected options recorded</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="index">Next</p>
          <h2>See the method applied</h2>
          <p>
            Case studies show the path from problem to evidence, including the parts that were simpler
            than expected.
          </p>
          <div className="actions">
            <Link className="btn" href="/projects">Case studies</Link>
            <Link className="btn alt" href="/about">About</Link>
          </div>
        </div>
      </section>
    </>
  );
}
