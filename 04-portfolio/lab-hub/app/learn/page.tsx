import { terms } from "@/content/learning";
import Tasks from "./Tasks";

export default function Learn() {
  return (<>
    <div className="page-head"><div className="wrap">
      <h1>Learning</h1>
      <p>Structured terms and tasks from my notes and current plan. Terms are plain-English; tasks are saved locally in this browser.</p>
    </div></div>
    <section><div className="wrap learn-grid">
      <div>
        <h2>Terms</h2>
        <p className="progress">{terms.length} terms · plain-English meanings</p>
        <div className="tasks">
          {terms.map(t => (
            <div className="term" key={t.term}>
              <h3>{t.term}</h3>
              <p>{t.meaning}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2>Tasks</h2>
        <Tasks />
      </div>
    </div></section>
  </>);
}
