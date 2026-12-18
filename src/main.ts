
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoResult } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args: string[] = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang") { i++; continue; }
  args.push(process.argv[i]);
}
const cmd = args[0];
if (!cmd) console.log("Usage: ara1513 demo | rights <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
else if (cmd === "--version") console.log("ara1513 1.0.0");
else if (cmd === "serve") serve();
else if (cmd === "grafico") { if (args[1]) writeFileSync(args[1], chartSvg()); else process.stdout.write(chartSvg()); }
else if (cmd === "demo") console.log(JSON.stringify(demoResult(), null, 2));
else if (cmd === "rights") {
  if (!args[1]) { console.error("missing JSON file"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf8"))), null, 2));
} else { console.error("unknown command:", cmd); process.exit(2); }
