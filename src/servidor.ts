
import { createServer } from "node:http";
import { analyze, demoResult } from "./core.ts";
import { pagina } from "./pagina.ts";
export const PORT = 15130;
export function serve(port = PORT) {
  const server = createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => { res.writeHead(code, { "Content-Type": type }); res.end(body); };
    if (req.url === "/") return send(200, pagina, "text/html; charset=utf-8");
    if (req.url === "/api/health") return send(200, JSON.stringify({ ok: true, agente: "ara1513", porta: PORT }));
    if (req.url === "/api/demo") return send(200, JSON.stringify(demoResult()));
    if (req.url === "/api/rights" && req.method === "POST") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { try { send(200, JSON.stringify(analyze(JSON.parse(body)))); } catch (e) { send(400, JSON.stringify({ error: String(e) })); } });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
  server.listen(port, "127.0.0.1", () => console.log(`ARA 1513 at http://127.0.0.1:${port} (local only)`));
  return server;
}
