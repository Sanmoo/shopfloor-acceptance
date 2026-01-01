import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";

await test("o módulo funciona num container limpo", () => {
  const source = join(import.meta.dirname, "../src");
  const program = 'import { multiplica } from "/src/index.js"; console.log(multiplica(6, 7));';
  const node = ["node", "--input-type=module", "--eval", program];
  const image = "public.ecr.aws/docker/library/node:24-alpine";
  const container = ["run", "--rm", "--volume", `${source}:/src:ro`, image, ...node];
  const output = execFileSync("docker", container, { encoding: "utf8" });
  assert.equal(output, "42\n");
});
