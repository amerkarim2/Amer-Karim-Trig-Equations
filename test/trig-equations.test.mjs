import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const T = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the solutions in one turn for sine", () => {
  assert.deepEqual(T.inOneTurn("sin", 0.5), [30, 150]);
  assert.deepEqual(T.inOneTurn("sin", -0.5), [210, 330]);
  assert.deepEqual(T.inOneTurn("sin", 1), [90], "one solution when the curve only touches");
  assert.deepEqual(T.inOneTurn("sin", -1), [270]);
  assert.deepEqual(T.inOneTurn("sin", 0), [0, 180]);
  assert.throws(() => T.inOneTurn("sin", 1.5), /بين -1 و 1/);
});

test("the solutions in one turn for cosine", () => {
  assert.deepEqual(T.inOneTurn("cos", 0.5), [60, 300]);
  assert.deepEqual(T.inOneTurn("cos", -0.5), [120, 240]);
  assert.deepEqual(T.inOneTurn("cos", 1), [0]);
  assert.deepEqual(T.inOneTurn("cos", -1), [180]);
  assert.deepEqual(T.inOneTurn("cos", 0), [90, 270]);
});

test("the solutions in one turn for tangent, which repeat twice a turn", () => {
  assert.deepEqual(T.inOneTurn("tan", 1), [45, 225]);
  assert.deepEqual(T.inOneTurn("tan", -1), [135, 315]);
  assert.deepEqual(T.inOneTurn("tan", 0), [0, 180]);
  assert.deepEqual(T.inOneTurn("tan", 2), [63.434948823, 243.434948823]);
});

test("the reference angle and the quadrant", () => {
  close(T.referenceAngle("sin", 0.5), 30, 1e-9);
  close(T.referenceAngle("sin", -0.5), 30, 1e-9, "the sign does not change the reference angle");
  close(T.referenceAngle("tan", 1), 45, 1e-9);
  assert.equal(T.quadrant(30), "الأول");
  assert.equal(T.quadrant(150), "التاني");
  assert.equal(T.quadrant(210), "التالت");
  assert.equal(T.quadrant(330), "الرابع");
  assert.equal(T.quadrant(90), "على المحور");
  assert.equal(T.quadrant(-30), "الرابع", "a negative angle is measured round the other way");
});

test("the solutions inside a wider range", () => {
  assert.deepEqual(T.solutionsIn("sin", 0.5, 0, 720), [30, 150, 390, 510]);
  assert.deepEqual(T.solutionsIn("cos", 0.5, 0, 360), [60, 300]);
  assert.deepEqual(T.solutionsIn("tan", 1, 0, 180), [45]);
  assert.deepEqual(T.solutionsIn("sin", 0.5, 360, 720), [390, 510]);
  assert.throws(() => T.solutionsIn("sin", 0.5, 400, 500), /مفيش حل/);
  assert.throws(() => T.solutionsIn("sin", 0.5, 360, 0), /أكبر من بدايته/);
});

test("the general solution written out", () => {
  assert.equal(T.generalSolution("tan", 1), "x = 45° + 180° k");
  assert.equal(T.generalSolution("sin", 1), "x = 90° + 360° k");
  assert.match(T.generalSolution("sin", 0.5), /30° \+ 360° k/);
  assert.match(T.generalSolution("sin", 0.5), /150° \+ 360° k/);
  assert.throws(() => T.inOneTurn("sec", 1), /sin أو cos أو tan/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.TrigEquations, "object");
  assert.equal(context.TrigEquations.inOneTurn("sin", 0.5).join(","), "30,150", "an array from another realm, compared as text");
});