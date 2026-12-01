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
const { calculateMonthlyBillBalances, getBillingMonthDateRange } = loadedModule.exports;

test("billing month range includes only dates within the selected month", () => {
  assert.deepEqual(getBillingMonthDateRange("2024-02"), {
    startDate: "2024-02-01",
    endDate: "2024-02-29",
  });
  assert.deepEqual(getBillingMonthDateRange("2026-12"), {
    startDate: "2026-12-01",
    endDate: "2026-12-31",
  });
});

test("billing month range rejects invalid months", () => {
  assert.throws(() => getBillingMonthDateRange("2026-13"), /YYYY-MM/);
});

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
