"use client";

import Link from "next/link";
import { useEffect, useMemo, useReducer, useSyncExternalStore } from "react";
import { CheckCircle2, Circle, Clock, ExternalLink, FlaskConical, ShieldCheck, Trash2 } from "lucide-react";
import {
  getLab,
  getLevelProgress,
  getNextAction,
  getTopic,
  labs,
  solutionArchitectTrack,
  starterPlan,
  type ProgressMap,
  type TrackTopic
} from "@/data/syllabus/solution-architect-track";

const STORAGE_KEY = "engineeringos-sa-track-v1";
const DIMENSIONS = ["knowledge", "practice", "implementation", "interview"] as const;

type Progress = ProgressMap;

const EMPTY: Progress = {};

let snapshot: Progress = EMPTY;
let snapshotRaw: string | null = null;

function readSnapshot(): Progress {
  if (typeof window === "undefined") return EMPTY;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === snapshotRaw) return snapshot;
  snapshotRaw = raw;
  try {
    snapshot = raw ? (JSON.parse(raw) as Progress) : EMPTY;
  } catch {
    snapshot = EMPTY;
  }
  return snapshot;
}

function subscribeStore(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getServerSnapshot(): Progress {
  return EMPTY;
}

function writeProgress(progress: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage can be unavailable (private mode/quota); the track still works for the session.
  }
}

function isDone(topic: TrackTopic, progress: Progress): boolean {
  const entry = progress[topic.id];
  if (!entry) return false;
  return DIMENSIONS.every((dimension) => (entry[dimension] ?? 0) >= 2 || (dimension === "implementation" && !topic.requiresImplementation));
}

function completeTopic(progress: Progress, topic: TrackTopic): Progress {
  return {
    ...progress,
    [topic.id]: { knowledge: 2, practice: 2, implementation: topic.requiresImplementation ? 2 : 0, interview: 2 }
  };
}

function topicLink(topic: TrackTopic): string | null {
  if (topic.topicSlugs.length === 0) return null;
  return `/syllabus/${topic.topicSlugs[0]}`;
}

export function TrackDashboard() {
  const [, forceRender] = useReducer((value: number) => value + 1, 0);
  const progress = useSyncExternalStore(subscribeStore, readSnapshot, getServerSnapshot);

  useEffect(() => {
    // Re-read after mount so server-rendered markup and the first client render agree.
    forceRender();
  }, [forceRender]);

  const next = useMemo(() => getNextAction(progress), [progress]);
  const topics = useMemo(() => solutionArchitectTrack.flatMap((level) => level.modules.flatMap((module) => module.topics)), []);
  const completeCount = useMemo(() => topics.filter((topic) => isDone(topic, progress)).length, [progress, topics]);

  function mark(topic: TrackTopic) {
    const nextProgress = progress[topic.id] ? (() => {
      const copy = { ...progress };
      delete copy[topic.id];
      return copy;
    })() : completeTopic(progress, topic);
    writeProgress(nextProgress);
    forceRender();
  }

  function resetAll() {
    writeProgress(EMPTY);
    forceRender();
  }

  return (
    <div className="space-y-6">
      <section className="eo-glow-card p-6">
        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="text-sm font-semibold text-teal-700">Start here today</p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight md:text-3xl">
              {next ? `Study ${next.topic.title}` : "Track complete"}
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              {next
                ? `${next.topic.summary} ${next.reason}`
                : "Every topic has evidence. Move to a new project or revisit a weak area."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {next && (
                <>
                  <Link className="eo-primary-action inline-flex items-center gap-2 px-4 py-2.5 text-sm" href={`#${next.topic.id}`}>
                    {topicLink(next.topic) ? "Open topic" : "See the topic"}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link className="rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-semibold" href="/syllabus">
                    Browse syllabus
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="eo-panel p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-[var(--muted)]">Track progress</p>
                <p className="text-3xl font-semibold text-teal-700">
                  {completeCount}/{topics.length}
                </p>
              </div>
            </div>
            <div className="mt-4 eo-progress">
              <span style={{ width: `${topics.length ? (completeCount / topics.length) * 100 : 0}%` }} />
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Progress is stored in this browser. Marking a topic records knowledge/practice/interview at 2 and implementation at 2 when required.
            </p>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Five levels</h2>
          <p className="text-sm text-[var(--muted)]">A level is complete when all its topics have evidence and its gate is demonstrated.</p>
        </div>
        <button className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-semibold" onClick={resetAll} type="button">
          <Trash2 className="mr-2 inline h-4 w-4" aria-hidden="true" />
          Reset track
        </button>
      </div>

      {solutionArchitectTrack.map((level) => {
        const summary = getLevelProgress(level, progress);
        return (
          <section key={level.number} className="eo-panel p-5" id={`level-${level.number}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Level {level.number}</p>
                <h3 className="mt-1 text-lg font-semibold">{level.title}</h3>
                <p className="mt-1 max-w-3xl text-sm text-[var(--muted)]">{level.outcome}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold">{summary.complete}/{summary.total}</p>
                <p className="text-xs text-[var(--muted)]">topics with evidence</p>
              </div>
            </div>
            <div className="eo-progress mt-3">
              <span style={{ width: `${summary.total ? (summary.complete / summary.total) * 100 : 0}%` }} />
            </div>
            <p className="mt-2 text-xs text-[var(--muted)]">Gate: {level.gate}</p>

            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {level.modules.map((module) =>
                module.topics.map((topic) => {
                  const done = isDone(topic, progress);
                  const blocked = topic.prerequisites.filter((id) => {
                    const prerequisite = getTopic(id);
                    return prerequisite !== undefined && !isDone(prerequisite, progress);
                  });
                  return (
                    <li key={topic.id} className="rounded-lg border border-[var(--border)] p-3" id={topic.id}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-teal-700">
                            {module.id} · ~{Math.round(topic.estimatedMinutes / 60)}h
                          </p>
                          <p className="mt-1 font-medium">{topic.title}</p>
                          <p className="mt-1 text-sm text-[var(--muted)]">{topic.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => mark(topic)}
                          className={`shrink-0 rounded-lg border p-2 ${done ? "border-teal-700 bg-teal-700 text-white" : "border-[var(--border)]"}`}
                          aria-pressed={done}
                          aria-label={done ? `Mark ${topic.title} incomplete` : `Mark ${topic.title} complete`}
                        >
                          {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                        {topic.topicSlugs.length > 0 && (
                          <Link className="inline-flex items-center gap-1 text-teal-700 hover:underline" href={topicLink(topic) ?? "#"}>
                            {topic.topicSlugs[0]} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        )}
                        {topic.labIds.map((labId) => {
                          const lab = getLab(labId);
                          return lab ? (
                            <span key={labId} className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-amber-900">
                              <FlaskConical className="h-3 w-3" aria-hidden="true" />
                              {lab.id}
                            </span>
                          ) : null;
                        })}
                        {blocked.length > 0 && <span className="text-rose-700">Blocked by: {blocked.join(", ")}</span>}
                        {progress[topic.id] && (
                          <span>
                            evidence: {progress[topic.id].knowledge ?? 0}/{progress[topic.id].practice ?? 0}/
                            {progress[topic.id].implementation ?? 0}/{progress[topic.id].interview ?? 0}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </section>
        );
      })}

      <section className="eo-panel p-5" id="labs">
        <h2 className="text-lg font-semibold">AWS labs</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Every lab is sandbox-only, budget-checked and must end with verified cleanup. Full steps, cost and safety notes are in
          `docs/curricula/solution-architect-track/AWS-LAB-CATALOG.md`.
        </p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {labs.map((lab) => (
            <li key={lab.id} className="rounded-lg border border-[var(--border)] p-3">
              <p className="font-medium">
                {lab.id} — {lab.title}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {lab.existingLabId ? `Existing EngineeringOS lab: ${lab.existingLabId}. ` : "Proposed lab: add EnrichedHandsOnLab content in a follow-up. "}
                {lab.costNote}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Topic: {lab.topicId} · Level {lab.level} · Cleanup required: {lab.cleanupRequired ? "yes" : "no"}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="eo-panel p-5" id="plan">
        <h2 className="text-lg font-semibold">First week</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">Weekdays ~1 hour, weekend ~4 hours. Full details are in `START-HERE.md`.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {starterPlan.map((item) => (
            <li key={item.day} className="rounded-lg border border-[var(--border)] p-3">
              <p className="flex items-center gap-2 font-medium">
                <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                {item.day}
              </p>
              <p className="mt-1 text-sm">{item.focus}</p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {item.task} Expected output: {item.output}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">Criteria: {item.criteria}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs text-[var(--muted)]">
        Progress is stored per topic and dimension in this browser until the track is wired to the server-side progress repository.
        Topics without a Master Syllabus slug are proposed new topics and are not linked to `/syllabus` yet.
      </p>
    </div>
  );
}