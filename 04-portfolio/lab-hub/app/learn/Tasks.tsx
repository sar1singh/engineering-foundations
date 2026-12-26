"use client";
import { useEffect, useState } from "react";
import { initialTasks } from "@/content/learning";

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("sl-tasks");
      if (raw) setTasks(JSON.parse(raw));
    } catch {}
  }, []);
  const toggle = (id: string) => {
    const next = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    setTasks(next);
    localStorage.setItem("sl-tasks", JSON.stringify(next));
  };
  const done = tasks.filter(t => t.done).length;
  return (<>
    <p className="progress">{done}/{tasks.length} complete · saved in this browser</p>
    <div className="tasks">
      {tasks.map(t => (
        <div className="task" key={t.id}>
          <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} aria-label={t.title} />
          <p className={t.done ? "done" : ""}>{t.title}</p>
        </div>
      ))}
    </div>
  </>);
}
