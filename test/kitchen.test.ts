import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { sproutsPerPlate } from "../src/sprouts.ts";

describe("kitchen", () => {
  test("shares the sprouts evenly", () => {
    assert.equal(sproutsPerPlate(12, 4), 3);
  });

  test("makes sure nobody goes short", () => {
    assert.equal(sproutsPerPlate(7, 2), 4);
  });
});
