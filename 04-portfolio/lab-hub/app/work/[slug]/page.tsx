import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

export default async function WorkDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  const demo = p.slug === "booking" ? "/d/booking" : p.slug === "outbox" ? "/d/outbox" : null;
  return (<>
    <div className="page-head"><div className="wrap">
      <p className="kicker"><Link href="/work">Work</Link> / {p.demo_type}</p>
      <h1>{p.title}</h1>
      <div className="proj-meta"><span>{p.year}</span><span>{p.stack.length} technologies</span><span>{p.nda_safe ? "NDA-safe" : "Review before sharing"}</span></div>
      <div className="actions">{demo && <a className="btn" href={demo}>Open demo</a>}<a className="btn alt" href="/work">All work</a></div>
    </div></div>
    <div className="wrap proj-body">
      <div>
        <h2>Problem</h2><p>{p.problem}</p>
        <h2>Approach</h2><p>{p.approach}</p>
        <h2>Outcomes</h2><ul>{p.outcomes.map(o => <li key={o} style={{marginBottom:10}}>{o}</li>)}</ul>
      </div>
      <div>
        <h2>Stack</h2><ul className="stack">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
        <h2>Diagrams</h2><div className="placeholder">Diagram upload commits to the project repo. Listing and download will appear here.</div>
        <h2 style={{marginTop:32}}>Repo</h2><div className="placeholder">GitHub link and recent activity. Private repos behind login.</div>
      </div>
    </div>
  </>);
}
