import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The search box starts hidden and a script shows it, so the script has to put the cursor in it.
describe("the search box has the cursor when it is shown", () => {
  for (const [file, shown] of [["assets/js/compare.js", "input.value = state.q"], ["assets/js/pick.js", "toolbar.hidden = false"]]) {
    it(file, () => {
      const code = readFileSync(join(process.cwd(), file), "utf8");
      const focus = code.indexOf("input.focus({ preventScroll: true })");
      expect(focus).toBeGreaterThan(code.indexOf(shown));
      expect(code.slice(code.lastIndexOf("\n", focus), focus)).toContain("!input.value");
    });
  }
});
