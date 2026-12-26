import Link from "next/link";
import { writingTopics } from "../../lib/content";

export default function Writing() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Writing</p>
          <h1>Short notes, tied to work that can be explained.</h1>
          <p className="lede">
            Engineering writing here is deliberately small: one decision, one failure mode, one trade-off.
            No essays that could have been a meeting.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Published</p>
              <h2>Notes</h2>
            </div>
          </div>
          <div className="placeholder">
            No posts published yet. Notes will appear here as they are written, each tied to work that can
            be explained without exposing confidential material.
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <p className="index">Planned</p>
              <h2>What I intend to write</h2>
            </div>
          </div>
          <div className="timeline">
            {writingTopics.map((topic, index) => (
              <article className="job" key={topic}>
                <span className="when">Planned {String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{topic}</h3>
                  <p>A short note with a concrete example and the trade-off it reveals.</p>
                </div>
              </article>
            ))}
          </div>
          <div className="actions">
            <Link className="btn alt" href="/contact">Suggest a topic</Link>
          </div>
        </div>
      </section>
    </>
  );
}
