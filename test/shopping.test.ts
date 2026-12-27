import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { sproutsPerPlate } from "../src/sprouts.ts";

describe("shopping", () => {
  test("never promises sprouts we don't have", () => {
    assert.equal(sproutsPerPlate(7, 2), 3);
  });

  test("won't cook for nobody", () => {
    assert.throws(() => sproutsPerPlate(7, 0), RangeError);
  });
});
