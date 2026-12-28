import Link from "next/link";
import { projects } from "../lib/content";

function Diagram() {
  return (
    <svg
      viewBox="0 0 520 380"
      role="img"
      aria-label="Diagram of a request flowing through an API, a queue, workers, and a datastore"
    >
      <rect x="0" y="0" width="520" height="380" fill="#111216" />
      <g fontFamily="ui-monospace, monospace" fontSize="13" fill="#f4f1ea">
        <rect x="40" y="60" width="110" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
        <text x="95" y="93" textAnchor="middle">
          Client
        </text>

        <rect x="210" y="60" width="120" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
        <text x="270" y="93" textAnchor="middle">
          API
        </text>

        <rect x="400" y="60" width="80" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
        <text x="440" y="93" textAnchor="middle">
          Data
        </text>

        <rect x="210" y="230" width="120" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
        <text x="270" y="263" textAnchor="middle">
          Workers
        </text>

        <rect x="400" y="230" width="80" height="56" fill="#23262f" stroke="#6e8eff" strokeWidth="1.5" />
        <text x="440" y="263" textAnchor="middle">
          Queue
        </text>

        <path d="M150 88 H205" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M330 88 H395" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M270 116 V225" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M330 258 H395" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M440 116 V225" stroke="#6e8eff" strokeWidth="1.5" strokeDasharray="5 7" />
      </g>
    </svg>
  );
}

export default function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Sarwan Singh · Software architect</p>
            <h1>Systems I design, build, and can defend under questioning.</h1>
            <p className="lede">
              I work on distributed backend platforms: API contracts, event-driven integration,
              data modelling, and the operational glue that keeps a system running. Ten-plus years
              in TypeScript/Node and AWS.
            </p>
            <div className="actions">
              <Link className="btn" href="/case-studies">
                View work
              </Link>
              <Link className="btn alt" href="/architecture">
                How I approach a system
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <Diagram />
            <div className="art-head">
              <span>Request path</span>
              <span>sync + async</span>
            </div>
            <div className="art-foot">
              <span>SarwanLabs</span>
              <span>diagram 01</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">01 — Selected work</p>
              <h2>Selected work, with the reasoning left in</h2>
            </div>
            <Link href="/case-studies">All case studies</Link>
          </div>
          <div className="rows">
            {featured.map((project, index) => (
              <Link className="row" key={project.slug} href={`/case-studies/${project.slug}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="title">{project.title}</span>
                <span className="meta">Design exercise · {project.year}</span>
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
              <p className="index">02 — Approach</p>
              <h2>Fewer decisions, better defended</h2>
            </div>
          </div>
          <div className="grid-3">
            <div>
              <h3>Requirements first</h3>
              <p>Separate must-haves from nice-to-haves, then let constraints pick the architecture.</p>
            </div>
            <div>
              <h3>Failure first</h3>
              <p>Design the retry, the dead letter, and the recovery path before the happy path is praised.</p>
            </div>
            <div>
              <h3>Decisions recorded</h3>
              <p>Short records: context, decision, trade-off, rejected option. So the next engineer can challenge, not redo.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <p className="index">03 — Currently</p>
            <h2>Building in the open</h2>
            <p>
              SarwanLabs publishes original, NDA-safe case studies and short engineering notes.
              EngineeringOS is the learning and career-readiness system that feeds the evidence.
            </p>
          </div>
          <div>
            <h3>Where to look next</h3>
            <p>
              <Link href="/writing">Writing</Link> · <Link href="/systems-lab">Systems Lab</Link> ·{" "}
              <Link href="/experience">Experience</Link> · <Link href="/resume">Resume</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}