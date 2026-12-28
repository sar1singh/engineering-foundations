import { describe, expect, it } from "vitest";
import {
  navigation,
  primaryCta,
  primaryNavigation,
  utilityNavigation,
} from "./navigation";

const routes = new Set([
  "/",
  "/systems-lab",
  "/case-studies",
  "/about",
  "/contact",
  "/projects",
  "/experience",
  "/architecture",
  "/writing",
  "/resume",
]);

describe("navigation", () => {
  it("has five primary and five utility links", () => {
    expect(primaryNavigation).toHaveLength(5);
    expect(utilityNavigation).toHaveLength(5);
    expect(navigation).toHaveLength(5);
  });

  it("exposes the Stitch primary path and a conversation CTA", () => {
    expect(primaryNavigation.map((link) => link.label)).toEqual([
      "Home",
      "Systems Lab",
      "Case Studies",
      "About",
      "Contact",
    ]);
    expect(primaryCta).toEqual({ href: "/contact", label: "Start a Conversation" });
  });

  it("keeps compatibility routes in the utility set", () => {
    expect(utilityNavigation.map((link) => link.href)).toEqual([
      "/projects",
      "/experience",
      "/architecture",
      "/writing",
      "/resume",
    ]);
  });

  it("points only at known internal routes", () => {
    for (const link of [...primaryNavigation, ...utilityNavigation]) {
      expect(link.href.startsWith("/")).toBe(true);
      expect(routes.has(link.href)).toBe(true);
    }
  });
});