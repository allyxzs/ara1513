
export const REF = "2026-12-18";
export interface Flight { airline: string; route: string; date: string; delay_hours: number; cancelled: boolean; distance_km: number; expenses: number; }
export interface Input { reference_date?: string; flights: Flight[]; }
export const demoData: Input = {"reference_date": "2026-12-18", "flights": [{"airline": "Example Air", "route": "GRU → LIS", "date": "2026-12-05", "delay_hours": 5.5, "cancelled": false, "distance_km": 7900, "expenses": 180.0}, {"airline": "Example Air", "route": "GRU → SSA", "date": "2026-11-12", "delay_hours": 0, "cancelled": true, "distance_km": 1450, "expenses": 320.5}, {"airline": "Regional Example", "route": "CNF → GRU", "date": "2026-10-03", "delay_hours": 1.5, "cancelled": false, "distance_km": 490, "expenses": 0}]};

export function band(f: Flight): string {
  if (f.cancelled) return "cancelled — rebooking/refund + assistance to check";
  if (f.delay_hours >= 4) return "long delay (4h+) — assistance and compensation rules to check";
  if (f.delay_hours >= 2) return "delay 2–4h — assistance (food/communication) to check";
  if (f.delay_hours >= 1) return "short delay (1–2h) — keep records";
  return "on time / minimal delay";
}
export function analyze(input: Input) {
  if (!input || !Array.isArray(input.flights) || input.flights.length === 0) throw new Error("input needs a non-empty flights list");
  const rows = input.flights.map(f =>
    `${f.date} · ${f.airline} · ${f.route} · ${f.distance_km} km · ${f.cancelled ? "CANCELLED" : "delay " + f.delay_hours + "h"} · expenses ${Number(f.expenses).toFixed(2)} · ${band(f)}`);
  const claimable = input.flights.filter(f => f.cancelled || f.delay_hours >= 2).length;
  const expenses = Math.round(input.flights.reduce((s, f) => s + Number(f.expenses || 0), 0) * 100) / 100;
  const longDelay = input.flights.filter(f => !f.cancelled && f.delay_hours >= 4).length;
  const cancelled = input.flights.filter(f => f.cancelled).length;
  return {
    agente: "ara1513", reference_date: REF, claimable, expenses_total: expenses,
    metrics: [
      { label: "flights to review", value: String(claimable) },
      { label: "expenses to document", value: expenses.toFixed(2) },
      { label: "cancelled", value: String(cancelled) },
    ],
    rows,
    notes: [
      "Keep: booking confirmation, boarding passes, delay/cancellation notice, receipts for food, hotel and transport.",
      "Ask the airline in writing first and keep the protocol; escalate to the aviation/consumer authority if unresolved.",
      "General information only — not legal advice; passenger-rights rules and amounts vary by country, route and cause of disruption.",
    ],
    chart: [
      { label: "cancelled", value: cancelled },
      { label: "long delay 4h+", value: longDelay },
      { label: "claimable", value: claimable },
    ],
    input,
  };
}
export function demoResult() { return analyze(demoData); }
