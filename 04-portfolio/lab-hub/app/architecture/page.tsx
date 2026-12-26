import Link from "next/link";

export default function Architecture() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Architecture</h1>
          <p>
            How I approach a system, and how case studies on this site are structured. The goal is a
            decision you can defend, not a diagram that looks complete.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Method</h2>
              <ol className="stack" style={{ listStyle: "decimal", paddingLeft: 18 }}>
                <li>Requirements and scope — separate must-haves from nice-to-haves.</li>
                <li>Capacity and constraints — scale, latency, budget, deadlines.</li>
                <li>Data and API model — the invariants that must hold.</li>
                <li>Components and selection — simplest option that fits.</li>
                <li>Failure handling — retries, queues, dead letters, recovery.</li>
                <li>Trade-offs and ADRs — what we give up, and why.</li>
                <li>Verification — tests, load, or a measurable check.</li>
              </ol>
            </div>
            <div>
              <h2>How to read a case study</h2>
              <p>
                Each one follows the same path: problem, functional and non-functional requirements,
                the chosen model, components, failure behaviour, trade-offs, and evidence.
              </p>
              <p>
                Scenarios are original or rebuilt. Client names and internal material are withheld, and
                numbers are marked when they are projections rather than measurements.
              </p>
            </div>
          </div>

          <h2 style={{ marginTop: 48 }}>Rules I apply</h2>
          <ul className="stack">
            <li>Publish only original, NDA-safe scenarios.</li>
            <li>No invented metrics; label assumptions.</li>
            <li>Prefer boring, operable technology.</li>
            <li>Document the rejected alternative.</li>
            <li>Design for the failure you can actually test.</li>
          </ul>

          <div className="actions" style={{ marginTop: 32 }}>
            <Link className="btn" href="/work">Case studies</Link>
            <Link className="btn alt" href="/about">About</Link>
          </div>
        </div>
      </section>
    </>
  );
}
