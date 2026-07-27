import { deepEqual } from "./deepequal.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("nested", () => {
  assert.ok(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }));
  assert.ok(!deepEqual({ a: 1 }, { a: 2 }));
});
