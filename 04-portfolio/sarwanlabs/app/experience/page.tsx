import { experience } from "../../lib/content";

export default function Experience() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Experience</p>
          <h1>A decade of backend work, with more architecture each year.</h1>
          <p className="lede">
            Roles are listed with employer names withheld. The scope and the work are the useful part.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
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

          <div className="split" style={{ marginTop: 48 }}>
            <div>
              <p className="index">Core</p>
              <h2>What I bring</h2>
              <ul className="stack">
                <li>System design</li>
                <li>AWS</li>
                <li>Node.js</li>
                <li>TypeScript</li>
                <li>Data modelling</li>
                <li>Event-driven architecture</li>
                <li>Observability</li>
                <li>Infrastructure as code</li>
              </ul>
            </div>
            <div>
              <p className="index">How I use it</p>
              <h2>Where the leverage is</h2>
              <p>
                The leverage is usually in boundaries: where a service ends, what a contract promises,
                and what happens when a dependency is slow or wrong. Those decisions are cheap to make
                early and expensive to change later.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
