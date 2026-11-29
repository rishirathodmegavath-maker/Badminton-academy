import assert from "node:assert/strict";
import test from "node:test";
import { allowedRequestOrigins } from "../src/shared/request-origin";

test("a plain-http loopback server accepts localhost and 127.0.0.1 on its own port, and nothing else", () => {
  assert.deepEqual(allowedRequestOrigins("http://127.0.0.1:3350").sort(), ["http://127.0.0.1:3350", "http://localhost:3350"]);
  assert.deepEqual(allowedRequestOrigins("http://localhost:3100").sort(), ["http://127.0.0.1:3100", "http://localhost:3100"]);
  assert.ok(!allowedRequestOrigins("http://127.0.0.1:3350").includes("http://127.0.0.1:3351"));
});

test("a real deployment accepts only its own origin", () => {
  assert.deepEqual(allowedRequestOrigins("https://academy.example.com"), ["https://academy.example.com"]);
  assert.deepEqual(allowedRequestOrigins("https://localhost:3350"), ["https://localhost:3350"]);
  assert.deepEqual(allowedRequestOrigins("http://academy.example.com"), ["http://academy.example.com"]);
});
