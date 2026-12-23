import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (f) => readFileSync(join(process.cwd(), f), "utf8");
const LINK = '<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=1">';
const layout = read("_layouts/default.html");
const css = read("assets/css/style.css");

describe("Flisk Sans typeface", () => {
  it("every page kind uses the default layout, which links the stylesheet before the site CSS", () => {
    // index/tab pages come from _layouts/tab.html (layout: default); the rest name it in their front matter.
    for (const f of ["_layouts/tab.html", "404.html", "about.html", "pick.html"]) {
      expect(read(f), f).toMatch(/^---\nlayout: default\n/);
    }
    const at = layout.indexOf(LINK);
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeLessThan(layout.indexOf("/assets/css/style.css"));
  });

  it("sets Flisk Sans first in the text stack and drops the old fonts", () => {
    expect(css).toMatch(/--font-body: "Flisk Sans", system-ui/);
    expect(css).toMatch(/h1, h2, h3 \{\n  font-weight: 450;[^}]*letter-spacing: -0\.016em/);
    for (const text of [layout, css]) {
      expect(text).not.toMatch(/Satoshi|DM Sans|JetBrains|fontshare|googleapis|gstatic/);
    }
  });

  it("has no CSP that blocks it, and says GitHub receives the IP address", () => {
    expect(layout).not.toMatch(/Content-Security-Policy/i);
    expect(layout).toContain("Flisk Sans");
    expect(layout).toContain("raw.githubusercontent.com");
    expect(layout).toContain("IP address");
  });
});
