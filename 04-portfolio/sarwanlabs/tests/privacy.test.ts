import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const privacy = fileURLToPath(
  new URL("../../../scripts/check-privacy.sh", import.meta.url),
);

function scan(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "privacy-"));
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(dir, name), content);
  }
  return spawnSync("bash", [privacy, dir], { encoding: "utf8" });
}

describe("privacy gate", () => {
  it("passes clean text and images", () => {
    const result = scan({
      "clean.txt": "A clean portfolio page.\n",
      "portrait.png": "not-a-real-png",
    });
    expect(result.status).toBe(0);
  });

  it("fails on a legacy client image filename", () => {
    const result = scan({
      ["proj-" + "co" + "x" + ".png"]: "not-a-real-png\n",
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/Privacy gate/);
  });

  it("fails on confidential text", () => {
    const result = scan({
      "bad.txt": "This mentions E" + "PAM.\n",
    });
    expect(result.status).toBe(1);
  });
});