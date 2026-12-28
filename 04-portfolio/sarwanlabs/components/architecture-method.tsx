export const architectureMethod = [
  "Requirements and scope — separate must-haves from nice-to-haves before drawing anything.",
  "Capacity and constraints — scale, latency, budget, deadlines, and the team that will operate it.",
  "Data and API model — the invariants that must hold, and the contracts that protect them.",
  "Components and selection — the simplest option that fits; justify anything exotic.",
  "Failure handling — retries, queues, dead letters, recovery, and who is paged.",
  "Trade-offs and ADRs — what we give up, why, and which alternative was rejected.",
  "Verification — a test, a load run, or a measurable check that would catch a bad decision.",
];

export default function ArchitectureMethod() {
  return (
    <ol className="method">
      {architectureMethod.map((item, index) => (
        <li key={item}>
          <div>
            <strong>Step {index + 1}</strong>
            <p>{item}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}