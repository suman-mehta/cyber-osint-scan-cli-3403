#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { get as httpsGet } from "node:https";
import { get as httpGet } from "node:http";
import { URL } from "node:url";
import { resolve } from "node:path";
import { exit } from "node:process";

function parseArgs() {
  const args = process.argv.slice(2);
  const result = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--url" && i + 1 < args.length) {
      result.url = args[++i];
    } else if (args[i] === "--file" && i + 1 < args.length) {
      result.file = resolve(args[++i]);
    }
  }
  return result;
}

async function fetchOSINT(target) {
  return new Promise((resolvePromise, reject) => {
    const urlObj = new URL(target);
    const getter = urlObj.protocol === "https:" ? httpsGet : httpGet;
    const req = getter(urlObj, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        const body = Buffer.concat(chunks).toString();
        resolvePromise({
          statusCode: res.statusCode,
          headers: res.headers,
          contentLength: body.length
        });
      });
    });
    req.on("error", reject);
  });
}

async function scanFile(filePath) {
  const content = await readFile(filePath, "utf8");
  const patterns = [
    /eval\s*\(/g,
    /exec\s*\(/g,
    /child_process\.exec\s*\(/g
  ];
  let total = 0;
  const matches = {};
  for (const pat of patterns) {
    const m = content.match(pat);
    const count = m ? m.length : 0;
    if (count) {
      matches[pat.source] = count;
      total += count;
    }
  }
  return { total, matches };
}

async function main() {
  const { url, file } = parseArgs();
  const report = {};

  if (url) {
    try {
      report.osint = await fetchOSINT(url);
    } catch (e) {
      report.osintError = e.message;
    }
  }

  if (file) {
    try {
      report.staticScan = await scanFile(file);
    } catch (e) {
      report.fileError = e.message;
    }
  }

  console.log(JSON.stringify(report, null, 2));
  exit(0);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
