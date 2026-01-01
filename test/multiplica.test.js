import assert from "node:assert/strict";
import { test } from "node:test";
import { multiplica } from "../src/index.js";

await test("multiplica dois números", () => {
  assert.equal(multiplica(6, 7), 42);
});
