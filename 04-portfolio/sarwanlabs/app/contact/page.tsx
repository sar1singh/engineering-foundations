import Link from "next/link";

export default function Contact() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="index">Contact</p>
          <h1>Start with a specific question.</h1>
          <p className="lede">
            For architecture review, collaboration, or a question about a case study, get in touch.
            Specifics make for a useful reply.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="index">Preferred</p>
              <h2>GitHub</h2>
              <p>
                Open an issue or send a message on the{" "}
                <a href="https://github.com/sar1singh">GitHub profile</a>. It keeps the context in one
                place and is easy to search later.
              </p>
            </div>
            <div>
              <p className="index">Please avoid</p>
              <h2>Bulk and confidential enquiries</h2>
              <p>
                No bulk enquiries, and please do not send client material. If you are referencing a
                case study, mention which one so I can point you to the relevant detail.
              </p>
            </div>
          </div>

          <div className="actions">
            <a className="btn" href="https://github.com/sar1singh">GitHub</a>
            <Link className="btn alt" href="/projects">See work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
