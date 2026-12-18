
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, band, demoData, demoResult } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";
import { pagina } from "../src/pagina.ts";

test("demo bands and totals", () => {
  const r = demoResult();
  assert.equal(r.claimable, 2); assert.equal(r.expenses_total, 500.5);
  assert.match(band(demoData.flights[0]), /long delay/);
  assert.match(band(demoData.flights[1]), /cancelled/);
});
test("empty rejected", () => assert.throws(() => analyze({ flights: [] })));
test("chart deterministic", () => assert.equal(chartSvg(), chartSvg()));
test("i18n three languages, same keys", () => {
  const m = pagina.match(/const I18N=(\{.*?\});let lang/s); assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(d.en).sort(), Object.keys(d.pt).sort());
  assert.deepEqual(Object.keys(d.en).sort(), Object.keys(d.es).sort());
  assert.match(pagina, /data-lang="pt"/); assert.match(pagina, /localStorage/);
});
test("readmes linked", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const o of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(t.includes(o), f + " missing " + o);
  }
});
