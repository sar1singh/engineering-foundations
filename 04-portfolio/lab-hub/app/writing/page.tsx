import Link from "next/link";

export default function Writing() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Writing</h1>
          <p>Short engineering notes: architecture decisions, failure post-mortems, and what I got wrong.</p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="placeholder">
            No posts published yet. Notes will appear here as they are written — short, specific, and
            tied to work that can be explained without exposing confidential material.
          </div>

          <div className="actions" style={{ marginTop: 32 }}>
            <Link className="btn alt" href="/contact">Suggest a topic</Link>
          </div>
        </div>
      </section>
    </>
  );
}
