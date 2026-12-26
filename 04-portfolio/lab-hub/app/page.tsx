import Link from "next/link";
import { projects } from "@/content/projects";
import HeroArt from "./HeroArt";
import ProjectThumb from "./ProjectThumb";

export default function Home() {
  const selected = projects.filter(p => p.featured).slice(0, 3);
  return (<>
    <section className="hero"><div className="wrap hero-grid">
      <div>
        <p className="kicker">SarwanLabs · Software architect</p>
        <h1>Systems I design, build, and can defend under questioning.</h1>
        <p className="lede">I work on distributed backend platforms, event-driven architecture, and governed AI systems. Ten-plus years across AWS, TypeScript/Node, and regulated product teams.</p>
        <div className="hero-meta"><span><strong>Based</strong> Delhi NCR / remote</span><span><strong>Focus</strong> Backend, cloud, GenAI architecture</span><span><strong>Now</strong> Building demos and the SarwanLabs hub</span></div>
      </div>
      <HeroArt />
    </div></section>

    <div className="marquee" aria-hidden="true"><div className="marquee-track">
      <span>AWS</span><span>TypeScript</span><span>Node.js</span><span>Kafka</span><span>DynamoDB</span><span>Redis</span><span>pgvector</span><span>MCP</span><span>GenAI</span><span>System design</span>
      <span>AWS</span><span>TypeScript</span><span>Node.js</span><span>Kafka</span><span>DynamoDB</span><span>Redis</span><span>pgvector</span><span>MCP</span><span>GenAI</span><span>System design</span>
    </div></div>

    <section><div className="wrap">
      <div className="sec-head"><h2>Selected work</h2><Link href="/work">All work</Link></div>
      <div className="rows">
        {selected.map((p, i) => (
          <Link className="row work-row" key={p.slug} href={`/work/${p.slug}`} style={{ animationDelay: `${i * 60}ms` }}>
            <span className="thumb-cell"><ProjectThumb slug={p.slug} /></span>
            <span className="idx">{String(i + 1).padStart(2, "0")}</span>
            <span className="tt">{p.title}</span>
            <span className="meta">{p.demo_type} · {p.year}</span>
            <span className="arr">→</span>
          </Link>
        ))}
      </div>
    </div></section>

    <section className="wrap"><div className="split">
      <div><h2>Learning</h2><p>Structured terms and tasks, drawn from my daily notes and current plan. Built to be read, not grepped.</p><Link className="btn alt" href="/learn">Open learning</Link></div>
      <div><h2>Repos</h2><p>Public projects now; private repositories behind login when the token is ready.</p><Link className="btn alt" href="/lab">Browse repos</Link></div>
    </div></section>
  </>);
}
