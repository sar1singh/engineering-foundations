import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const guard = fileURLToPath(new URL("../../../scripts/check-no-confidential-content.sh", import.meta.url));

const CONFIDENTIAL = "E" + "PAM";
const CLIENT_NAME = "Co" + "x";

function scan(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "guard-"));
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(dir, name), content);
  }
  return spawnSync("bash", [guard, dir], { encoding: "utf8" });
}

describe("confidentiality guard", () => {
  it("passes clean content", () => {
    const result = scan({ "clean.txt": "A clean portfolio page.\n" });
    expect(result.status).toBe(0);
  });

  it("fails on confidential terms", () => {
    const result = scan({ "bad.txt": `This mentions ${CONFIDENTIAL}.\n` });
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/Confidentiality guard/);
  });

  it("scans every path it is given", () => {
    const result = scan({ "clean.txt": "ok\n", "bad.txt": `client: ${CLIENT_NAME}\n` });
    expect(result.status).toBe(1);
  });
});
