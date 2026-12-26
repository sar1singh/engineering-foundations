import Link from "next/link";

export default function Contact() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>Contact</h1>
          <p>
            For architecture review, collaboration, or a question about a case study, get in touch.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Preferred</h2>
              <p>
                <a href="https://github.com/sar1singh">GitHub</a> — open an issue or send a message.
                It keeps the context in one place and is easy to search later.
              </p>
            </div>
            <div>
              <h2>Not preferred</h2>
              <p>
                No bulk enquiries and no client material. If you are referencing a case study, mention
                which one so I can point you to the relevant detail.
              </p>
            </div>
          </div>

          <div className="actions" style={{ marginTop: 32 }}>
            <a className="btn" href="https://github.com/sar1singh">GitHub</a>
            <Link className="btn alt" href="/work">See work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
