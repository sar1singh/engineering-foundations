import Link from "next/link";

export default function Lab() {
  return (<>
    <div className="page-head"><div className="wrap">
      <h1>Repos</h1>
      <p>Minimal GitHub view. Public repositories are open; private repositories (lifeos-hq) stay behind login until a token is configured.</p>
    </div></div>
    <section><div className="wrap">
      <div className="rows">
        <a className="row" href="https://github.com/sar1singh/engineering-foundations" target="_blank" rel="noreferrer">
          <span className="idx">01</span><span className="tt">engineering-foundations</span>
          <span className="meta">public · portfolio + notes</span><span className="arr">→</span>
        </a>
        <div className="row">
          <span className="idx">02</span><span className="tt">lifeos-hq</span>
          <span className="meta">private · login required</span><span className="arr">·</span>
        </div>
      </div>
      <div style={{marginTop:32}}><h2>Diagrams</h2><p>Diagrams live in each project repo. Upload commits to the repo via the GitHub API once a token is available.</p><div className="placeholder">Upload / list / download view — next</div></div>
    </div></section>
  </>);
}
