"use client";
import { useState } from "react";

const NODES = {
  client: { label: "Client", title: "Client", text: "The request starts here. Keep this layer thin: identity, input, intent." },
  edge: { label: "Edge", title: "Edge", text: "TLS, auth, rate limits and routing. One controlled entry point before business logic." },
  api: { label: "API", title: "API / decision point", text: "Validates, authorizes and orchestrates. This is where the system's invariants are decided." },
  queue: { label: "Queue", title: "Queue", text: "Decouples work from the request. Retries, backpressure and durable messages matter here." },
  workers: { label: "Workers", title: "Workers", text: "Execute side effects. Make operations idempotent and observable; failures are normal." },
  state: { label: "State", title: "State", text: "Source of truth with constraints and transactions. Caches are derived, not authoritative." },
} as const;

type Key = keyof typeof NODES;

export default function HeroArt() {
  const [active, setActive] = useState<Key>("api");
  const current = NODES[active];

  const node = (key: Key, x: number, y: number, w = 132, h = 64) => (
    <g className={`node ${active === key ? "active" : ""}`}
      onMouseEnter={() => setActive(key)}
      onClick={() => setActive(key)}
      role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setActive(key); }}>
      <rect x={x} y={y} width={w} height={h} rx="6" />
      <text x={x + w / 2} y={y + h / 2 + 4}>{NODES[key].label}</text>
    </g>
  );

  return (
    <div className="art">
      <div className="art-head"><span>Reference flow</span><span>Click a node</span></div>
      <svg viewBox="0 0 560 500" role="group" aria-label="Interactive reference architecture">
        <rect width="560" height="500" fill="#e8e2d6" />
        <text x="28" y="40" className="art-label">SYSTEMS / HOW THEY FIT</text>

        {node("client", 28, 110)}
        {node("edge", 214, 110)}
        {node("api", 400, 110)}
        {node("queue", 214, 240)}
        {node("workers", 400, 240)}
        {node("state", 400, 370, 132, 64)}

        <line className="flow" x1="160" y1="142" x2="214" y2="142" />
        <line className="flow" x1="346" y1="142" x2="400" y2="142" />
        <line className="flow" x1="466" y1="174" x2="466" y2="240" />
        <line className="flow" x1="400" y1="272" x2="346" y2="272" />
        <line className="flow" x1="466" y1="304" x2="466" y2="370" />

        <circle cx="160" cy="142" r="4" className="pulse" />
        <circle cx="466" cy="272" r="4" className="pulse" />
        <circle cx="466" cy="337" r="4" className="pulse" />
      </svg>
      <div className="art-detail">
        <strong>{current.title}</strong>
        <p>{current.text}</p>
      </div>
      <div className="art-foot"><span>Request → event → worker → state</span><span>sketch, not a product</span></div>
    </div>
  );
}
