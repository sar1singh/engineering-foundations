import { describe, expect, it } from "vitest";
import { getAllSlugs, getProject, projects } from "./content";

describe("project content", () => {
  it("has six unique slugs", () => {
      expect(projects).toHaveLength(6);
      expect(new Set(getAllSlugs()).size).toBe(6);
    });

    it("retains exactly three currently validated featured records", () => {
      const featured = projects.filter((project) => project.featured);
      expect(featured).toHaveLength(3);
      expect(new Set(featured.map((project) => project.slug))).toEqual(
        new Set([
          "concurrent-seat-booking",
          "outbox-resilience-observability",
          "governed-rag-llm-gateway",
        ]),
      );
    });

  it("records provenance and design-only evidence for every project", () => {
    for (const project of projects) {
      expect(project.provenance.length).toBeGreaterThan(0);
      expect(project.evidence).toBe("Design only");
      expect(project.evidenceNote.length).toBeGreaterThan(0);
      expect(project.outcomes.length).toBeGreaterThan(0);
    }
  });

  it("does not claim measurement or production delivery in design outcomes", () => {
    const claimPattern = /\b(measured|demonstrated|exercised|implemented|shipped|deployed|production)\b/i;
    for (const project of projects) {
      for (const outcome of project.outcomes) {
        expect(outcome).not.toMatch(claimPattern);
      }
    }
  });

  it("rejects unknown slugs", () => {
    expect(getProject("does-not-exist")).toBeUndefined();
  });
});
