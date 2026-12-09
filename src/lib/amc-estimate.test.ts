import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateAmc, formatAed } from "./amc-estimate.ts";
import { prices } from "../data/prices.ts";

const plans = prices.amcPlans;

test("3 machines on Standard = machines × visits × price per visit", () => {
  const std = plans.find((p) => p.name === "Standard")!;
  const e = estimateAmc(plans, "Standard", 3);
  assert.ok(e);
  assert.equal(e.total, 3 * Number(std.visits) * std.from);
  assert.equal(e.visits, Number(std.visits));
  assert.equal(e.perVisit, std.from);
  // Owner, 9 Dec 2026: every split-AC plan is AED 250 per machine per visit → 3 × 4 × 250.
  assert.equal(e.total, 3000);
  assert.equal(formatAed(e.total), "3,000");
});

test("every plan prices 1 machine at its visits × from", () => {
  for (const p of plans) {
    assert.equal(estimateAmc(plans, p.name, 1)?.total, Number(p.visits) * p.from);
  }
  assert.equal(formatAed(12345), "12,345");
});

test("invalid inputs give no estimate", () => {
  assert.equal(estimateAmc(plans, "Standard", 0), null);
  assert.equal(estimateAmc(plans, "Standard", 2.5), null);
  assert.equal(estimateAmc(plans, "Standard", 101), null);
  assert.equal(estimateAmc(plans, "Gold", 3), null);
});
