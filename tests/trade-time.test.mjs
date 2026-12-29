// SPDX-License-Identifier: Apache-2.0
// Run with Node 24: node --test tests/trade-time.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { formatTradeTime } from "../src/components/trades/trade-time.ts";

const instant = "2026-01-01T01:00:00Z";

test("server and hydration render identical trade times across time zones", (t) => {
  const original = process.env.TZ;
  t.after(() => {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  });
  process.env.TZ = "UTC";
  const server = formatTradeTime(instant, false);
  process.env.TZ = "America/Los_Angeles";
  assert.equal(formatTradeTime(instant, false), server);
  assert.equal(formatTradeTime(instant, true), new Date(instant).toLocaleString());
});
