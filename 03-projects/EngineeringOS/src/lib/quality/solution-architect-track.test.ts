import { describe, expect, it } from "vitest";
import {
  getBlockedBy,
  getLab,
  getLevelProgress,
  getNextAction,
  getTopic,
  isTopicComplete,
  labs,
  solutionArchitectTrack,
  starterPlan,
  type ProgressMap
} from "@/data/syllabus/solution-architect-track";

const allTopics = solutionArchitectTrack.flatMap((level) => level.modules.flatMap((module) => module.topics));

function complete(topicId: string, progress: ProgressMap, implementation = 2): ProgressMap {
  return {
    ...progress,
    [topicId]: { knowledge: 2, practice: 2, implementation, interview: 2 }
  };
}

describe("Solution Architect track data", () => {
  it("has five ordered levels, 30 topics and a gate on every level", () => {
    expect(solutionArchitectTrack.map((level) => level.number)).toEqual([1, 2, 3, 4, 5]);
    expect(solutionArchitectTrack).toHaveLength(5);
    expect(allTopics).toHaveLength(30);
    for (const level of solutionArchitectTrack) {
      expect(level.modules.length).toBeGreaterThan(0);
      expect(level.gate.length).toBeGreaterThan(40);
      for (const mod of level.modules) {
        expect(mod.topics.length).toBeGreaterThan(0);
        expect(mod.title.length).toBeGreaterThan(0);
      }
    }
  });

  it("has unique topic and lab ids and no forward/unknown prerequisites", () => {
    const ids = allTopics.map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);

    const labIds = labs.map((lab) => lab.id);
    expect(new Set(labIds).size).toBe(labIds.length);

    const topicById = new Map(ids.map((id) => [id, true]));
    for (const topic of allTopics) {
      for (const prerequisiteId of topic.prerequisites) {
        expect(topicById.has(prerequisiteId), `${topic.id} prereq ${prerequisiteId}`).toBe(true);
      }
      for (const labId of topic.labIds) {
        expect(labIds, `${topic.id} lab ${labId}`).toContain(labId);
      }
      expect(topic.estimatedMinutes).toBeGreaterThan(0);
      expect(typeof topic.requiresImplementation).toBe("boolean");
      expect(topic.summary.length).toBeGreaterThan(20);
    }
  });

  it("keeps every lab attached to a real topic and a real level", () => {
    expect(labs).toHaveLength(12);
    expect(getLab("AWS-12")?.existingLabId).toBe("lab-aws-backup-dr");
    expect(getLab("AWS-01")?.existingLabId).toBeUndefined();
    for (const lab of labs) {
      const topic = getTopic(lab.topicId);
      expect(topic, `${lab.id} topic`).toBeDefined();
      expect(topic?.level, `${lab.id} level`).toBe(lab.level);
      expect(lab.costNote.length).toBeGreaterThan(10);
      expect(lab.cleanupRequired).toBe(true);
    }
  });

  it("maps the known AWS and HLD slugs to topics instead of inventing replacements", () => {
    const slugs = new Set(allTopics.flatMap((topic) => topic.topicSlugs));
    for (const slug of [
      "iam",
      "vpc",
      "ec2",
      "s3",
      "rds",
      "lambda",
      "sqs-sns",
      "dynamodb",
      "step-functions",
      "observability-slo-tracing",
      "security-threat-modeling",
      "hld-url-shortener",
      "hld-notification-system",
      "ci-cd-blue-green-canary"
    ]) {
      expect(slugs.has(slug), `missing slug ${slug}`).toBe(true);
    }
    expect(slugs.size).toBeGreaterThan(20);
  });
});

describe("Solution Architect track engine", () => {
  it("starts at Level 1 Module 1 with no progress", () => {
    const next = getNextAction({});
    expect(next?.topic.id).toBe("L1-M1");
    expect(next?.level).toBe(1);
  });

  it("advances to the next topic only after the previous one has evidence", () => {
    const progress = complete("L1-M1", {});
    expect(getNextAction(progress)?.topic.id).toBe("L1-M2");

    const throughM4 = ["L1-M1", "L1-M2", "L1-M3", "L1-M4"].reduce<ProgressMap>((acc, id) => complete(id, acc), {});
    expect(getNextAction(throughM4)?.topic.id).toBe("L1-M5");
  });

  it("requires implementation evidence when a topic says it is required", () => {
    const topic = getTopic("L1-M1");
    expect(topic?.requiresImplementation).toBe(true);

    const withoutImplementation: ProgressMap = {
      "L1-M1": { knowledge: 2, practice: 2, implementation: 0, interview: 2 }
    };
    expect(isTopicComplete(topic!, withoutImplementation)).toBe(false);

    const withImplementation = complete("L1-M1", {});
    expect(isTopicComplete(topic!, withImplementation)).toBe(true);
  });

  it("does not require implementation for a design-only topic", () => {
    const topic = getTopic("L1-M2");
    expect(topic?.requiresImplementation).toBe(false);

    const progress: ProgressMap = {
      "L1-M2": { knowledge: 2, practice: 2, implementation: 0, interview: 2 }
    };
    expect(isTopicComplete(topic!, progress)).toBe(true);
  });

  it("reports the specific incomplete prerequisite for a blocked topic", () => {
    const topic = getTopic("L2-M5");
    expect(topic?.prerequisites).toEqual(expect.arrayContaining(["L2-M1", "L1-M6"]));

    const progress = complete("L2-M1", {});
    expect(getBlockedBy(topic!, progress)).toEqual(["L1-M6"]);
  });

  it("returns null when every topic has evidence", () => {
    const progress = allTopics.reduce<ProgressMap>((acc, topic) => complete(topic.id, acc), {});
    expect(getNextAction(progress)).toBeNull();
    expect(getLevelProgress(solutionArchitectTrack[0], progress)).toEqual({ complete: 6, total: 6 });
  });

  it("keeps level progress accurate for a partial level", () => {
    const progress = ["L1-M1", "L1-M2"].reduce<ProgressMap>((acc, id) => complete(id, acc), {});
    expect(getLevelProgress(solutionArchitectTrack[0], progress)).toEqual({ complete: 2, total: 6 });
  });
});

describe("Solution Architect starter plan", () => {
  it("has seven days with real topics, resources, tasks, outputs and criteria", () => {
    expect(starterPlan).toHaveLength(7);
    for (const day of starterPlan) {
      expect(day.focus.length).toBeGreaterThan(10);
      expect(minutesOf(day)).toBeGreaterThan(0);
      expect(day.resource.length).toBeGreaterThan(10);
      expect(day.task.length).toBeGreaterThan(20);
      expect(day.output.length).toBeGreaterThan(10);
      expect(day.criteria.length).toBeGreaterThan(20);
    }
  });

  it("fits the weekday/weekend time budget", () => {
    const weekdayMinutes = starterPlan.filter((day) => !day.day.includes("Saturday") && !day.day.includes("Sunday")).reduce((sum, day) => sum + minutesOf(day), 0);
    const weekendMinutes = starterPlan.filter((day) => day.day.includes("Saturday") || day.day.includes("Sunday")).reduce((sum, day) => sum + minutesOf(day), 0);

    expect(weekdayMinutes).toBe(300);
    expect(weekendMinutes).toBe(480);
    expect(weekdayMinutes / 5).toBeLessThanOrEqual(60);
    expect(weekendMinutes / 2).toBeLessThanOrEqual(240);
  });
});

function minutesOf(day: { minutes: number }): number {
  return day.minutes;
}