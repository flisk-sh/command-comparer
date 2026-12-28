import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

describe("repository smoke checks", () => {
  it("has a valid README.md", () => {
    const readme = join(process.cwd(), "README.md");
    expect(existsSync(readme)).toBe(true);
    expect(readFileSync(readme, "utf8").trim().length).toBeGreaterThan(0);
  });

  it("has valid package.json if present", () => {
    const pkgPath = join(process.cwd(), "package.json");
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
      expect(typeof pkg.name).toBe("string");
    }
  });
});


describe("a click on a command's docs", () => {
  it("counts as open_docs, on a comparison and on a picked one", () => {
    const file = (name) => readFileSync(join(process.cwd(), name), "utf8");
    expect(file("_layouts/tab.html")).toContain('<a href="{{ tool.docs }}" target="_blank" rel="noopener" data-flisk-event="open_docs">');
    expect(file("assets/js/pick.js")).toContain('a.setAttribute("data-flisk-event", "open_docs");');
    expect(JSON.parse(file("docs/gel.json")).finished.event).toEqual(["open_docs"]);
  });
});
