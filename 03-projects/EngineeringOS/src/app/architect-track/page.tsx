import Link from "next/link";
import { ArrowLeft, BookOpenCheck, FlaskConical, Target } from "lucide-react";
import { TrackDashboard } from "@/components/architect-track/TrackDashboard";
import { labs, solutionArchitectTrack, starterPlan } from "@/data/syllabus/solution-architect-track";

export default function ArchitectTrackPage() {
  const topicCount = solutionArchitectTrack.flatMap((level) => level.modules.flatMap((module) => module.topics)).length;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/syllabus" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to syllabus
          </Link>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">Solution Architect Track</h1>
          <p className="mt-2 max-w-3xl text-[var(--muted)]">
            Five levels, from foundations to enterprise architecture. Pick a level, mark evidence as you complete it, and the
            “start here today” card will point to the next topic with unmet prerequisites surfaced.
          </p>
        </div>
        <div className="eo-panel px-4 py-3 text-sm">
          <p className="text-[var(--muted)]">Track contents</p>
          <p className="text-2xl font-semibold">
            {solutionArchitectTrack.length} levels · {topicCount} topics · {labs.length} labs
          </p>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="eo-panel p-4">
          <BookOpenCheck className="h-5 w-5 text-teal-700" aria-hidden="true" />
          <p className="mt-2 font-semibold">Learn with evidence</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Knowledge, practice, implementation and interview are tracked separately. Reading is not completion.</p>
        </div>
        <div className="eo-panel p-4">
          <Target className="h-5 w-5 text-teal-700" aria-hidden="true" />
          <p className="mt-2 font-semibold">One next step</p>
          <p className="mt-1 text-sm text-[var(--muted)]">The engine respects prerequisites, current level and existing evidence.</p>
        </div>
        <div className="eo-panel p-4">
          <FlaskConical className="h-5 w-5 text-teal-700" aria-hidden="true" />
          <p className="mt-2 font-semibold">Build in AWS safely</p>
          <p className="mt-1 text-sm text-[var(--muted)]">Sandbox only, budget alerts, cost notes and cleanup checks for every lab.</p>
        </div>
      </div>

      <TrackDashboard />

      <section className="eo-panel p-5" id="starter-plan">
        <h2 className="text-lg font-semibold">First week at a glance</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Read `START-HERE.md` for the diagnostic and the full plan. This is the default entry unless the diagnostic says otherwise.
        </p>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {starterPlan.map((item) => (
            <li key={item.day} className="rounded-lg border border-[var(--border)] p-3">
              <p className="font-medium">{item.day}</p>
              <p className="text-sm text-[var(--muted)]">{item.focus}</p>
              <p className="mt-1 text-sm">{item.task}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="text-xs text-[var(--muted)]">
        The original curriculum ZIP is preserved at{" "}
        <code>docs/curricula/solution-architect-track/source/EngineeringOS-Solution-Architect-Track.zip</code>.
      </p>
    </section>
  );
}