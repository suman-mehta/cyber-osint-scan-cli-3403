import test from "node:test";
import assert from "node:assert/strict";
import { writeFile, rm } from "node:fs/promises";
import { execFile } from "node:child_process";
import { resolve } from "node:path";
import { tmpdir } from "node:os";

const cliPath = resolve("src", "index.js");

test("static scan detects vulnerable patterns", async (t) => {
  const tmpFile = resolve(tmpdir(), "vuln-test.js");
  const code = `const { exec } = require('child_process');
exec('ls');
eval('2+2');
`;
  await writeFile(tmpFile, code, "utf8");

  const { stdout } = await new Promise((resolvePromise, reject) => {
    execFile("node", [cliPath, "--file", tmpFile], { encoding: "utf8" }, (error, out, err) => {
      if (error) reject(error);
      else resolvePromise({ stdout: out, stderr: err });
    });
  });

  const result = JSON.parse(stdout);
  assert.equal(result.staticScan.total, 2);
  await rm(tmpFile);
});

test("osint fetch returns status code", async (t) => {
  const { stdout } = await new Promise((resolvePromise, reject) => {
    execFile("node", [cliPath, "--url", "https://example.com"], { encoding: "utf8" }, (error, out, err) => {
      if (error) reject(error);
      else resolvePromise({ stdout: out, stderr: err });
    });
  });

  const result = JSON.parse(stdout);
  assert.equal(result.osint.statusCode, 200);
});
