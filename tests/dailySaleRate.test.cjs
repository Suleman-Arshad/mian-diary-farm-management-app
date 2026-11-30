const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");

const sourcePath = path.join(__dirname, "..", "lib", "dailySaleRate.ts");
const source = fs.readFileSync(sourcePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const loadedModule = { exports: {} };
new Function("module", "exports", compiled)(loadedModule, loadedModule.exports);
const { getDailySaleRate } = loadedModule.exports;

test("daily delivery rate prefers the saved snapshot over the current profile rate", () => {
  assert.equal(
    getDailySaleRate(
      { rate_per_kg: 240, custom_rate: null, qty_kg: 2.5, total_amount: 600 },
      250
    ),
    240
  );
});

test("legacy deliveries derive their rate from the recorded amount and quantity", () => {
  assert.equal(
    getDailySaleRate(
      { rate_per_kg: null, custom_rate: null, qty_kg: 2.5, total_amount: 600 },
      250
    ),
    240
  );
});
