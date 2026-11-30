const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");

const sourcePath = path.join(__dirname, "..", "lib", "monthlyBillMath.ts");
const source = fs.readFileSync(sourcePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
const loadedModule = { exports: {} };
new Function("module", "exports", compiled)(loadedModule, loadedModule.exports);
const { calculateMonthlyBillBalances } = loadedModule.exports;

test("monthly net payable includes only the selected month's charges and allocated payments", () => {
  assert.deepEqual(calculateMonthlyBillBalances(8000, 2500), {
    currentMonthBalance: 5500,
    netPayableAmount: 5500,
    outstandingBalance: 5500,
  });
});

test("month payments that exceed charges do not create a positive outstanding balance", () => {
  assert.deepEqual(calculateMonthlyBillBalances(1000, 1250), {
    currentMonthBalance: -250,
    netPayableAmount: -250,
    outstandingBalance: 0,
  });
});
