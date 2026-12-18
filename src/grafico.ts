
import { demoResult } from "./core.ts";
export function chartSvg(): string {
  const r = demoResult(); const mx = Math.max(1, ...r.chart.map(c => c.value));
  const h = 90 + r.chart.length * 54;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 ${h}"><rect width="820" height="${h}" rx="24" fill="#0b0f17"/><text x="24" y="42" font-family="sans-serif" font-size="22" font-weight="bold" fill="#f4f7fb">ARA 1513 — Air Passenger Rights</text>`;
  r.chart.forEach((c, i) => { const y = 70 + i * 54; const w = Math.round(520 * c.value / mx);
    s += `<text x="24" y="${y + 22}" font-family="sans-serif" font-size="15" fill="#f4f7fb">${c.label}</text><rect x="210" y="${y}" width="${w}" height="30" rx="8" fill="#818cf8"/><text x="${222 + w}" y="${y + 22}" font-family="sans-serif" font-size="15" fill="#a7b3c4">${c.value}</text>`; });
  return s + "</svg>\n";
}
