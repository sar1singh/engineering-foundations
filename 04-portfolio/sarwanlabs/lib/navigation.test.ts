import { describe, expect, it } from "vitest";
import { navigation } from "./navigation";

const routes = new Set([
  "/",
  "/about",
  "/experience",
  "/projects",
  "/architecture",
  "/writing",
  "/resume",
  "/contact",
]);

describe("navigation", () => {
  it("has seven internal links", () => {
    expect(navigation).toHaveLength(7);
  });

  it("points only at known internal routes", () => {
    for (const link of navigation) {
      expect(link.href.startsWith("/")).toBe(true);
      expect(routes.has(link.href)).toBe(true);
    }
  });
});
