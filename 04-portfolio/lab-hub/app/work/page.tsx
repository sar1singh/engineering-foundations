import Link from "next/link";
import { projects } from "@/content/projects";
import ProjectThumb from "@/app/ProjectThumb";

export default async function Work({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const all = type === "demo" ? projects.filter(p => p.demo_type === "micro-demo")
    : type === "case" ? projects.filter(p => p.demo_type === "case-study")
    : projects;
  return (<>
    <div className="page-head"><div className="wrap">
      <h1>Work</h1>
      <p>Micro-demos and NDA-safe case studies. Client names withheld; scenarios are original or rebuilt.</p>
      <div className="proj-meta"><span><a href="/work">All</a></span><span><a href="/work?type=demo">Micro-demos</a></span><span><a href="/work?type=case">Case studies</a></span></div>
    </div></div>
    <section><div className="wrap"><div className="rows">
      {all.map((p, i) => (
        <Link className="row work-row" key={p.slug} href={`/work/${p.slug}`}>
          <span className="thumb-cell"><ProjectThumb slug={p.slug} /></span>
          <span className="idx">{String(i + 1).padStart(2, "0")}</span>
          <span className="tt">{p.title}</span>
          <span className="meta">{p.demo_type} · {p.year}</span>
          <span className="arr">→</span>
        </Link>
      ))}
    </div></div></section>
  </>);
}
