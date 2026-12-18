# ARA 1513 — Air Passenger Rights

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1513 logo">

> Plan what to claim after a delay or cancellation: delay bands, expenses and the documents to keep.

## What it does

**Air Passenger Rights** (TypeScript, local-first) — flight delay and cancellation rights planner. UI metaphor: *departure board rights*, accent `#818cf8`, dark premium glass dashboard. The web interface is complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector and the preference saved in `localStorage`.

## Screenshot

![print](assets/print.png)

## Deterministic demo

```bash
./bin/ara1513 demo
./bin/ara1513 rights exemplo/voos.json
```

```text
{
  "agente": "ara1513",
  "reference_date": "2026-12-18",
  "claimable": 2,
  "expenses_total": 500.5,
  "metrics": [
    {
      "label": "flights to review",
      "value": "2"
    },
    {
      "label": "expenses to document",
      "value": "500.50"
    },
    {
      "label": "cancelled",
      "value": "1"
    }
  ],
  "rows": [
    "2026-12-05 · Example Air · GRU → LIS · 7900 km · delay 5.5h · expenses 180.00 · long delay (4h+) — assistance and compensation rules to check",
    "2026-11-12 · Example Air · GRU → SSA · 1450 km · CANCELLED · expenses 320.50 · cancelled — rebooking/refund + assistance to check",
    "2026-10-03 · Regional Example · CNF → GRU · 490 km · delay 1.5h · expenses 0.00 · short delay (1–2h) — keep records"
  ],
  "notes": [
    "Keep: booking confirmation, boarding passes, delay/cancellation notice, receipts for food, hotel and transport.",
    "Ask the airline in writing first and keep the protocol; escalate to the aviation/consumer authority if unresolved.",
    "General information only — not legal advice; passenger-rights rules and amounts vary by country, route and cause of disruption."
  ],
  "chart": [
    {
      "label": "cancelled",
      "value": 1
    },
    {
      "label": "long delay 4h+",
      "value": 1
    },
    {
      "label": "claimable",
      "value": 2
    }
  ],
  "input": {
    "reference_date": "2026-12-18",
    "fligh
…
```

## Chart

![chart](assets/grafico.svg)

## Run it

```bash
./bin/ara1513 serve          # http://127.0.0.1:15130
./bin/ara1513 --version
make check
```

## Local API

- `GET /api/health` → `{"ok":true,"agente":"ara1513","porta":15130}`
- `GET /api/demo` → deterministic demo result (reference date 2026-12-18, fictional data)
- `POST /api/rights` → JSON body like `exemplo/voos.json`

## Tests

```bash
make check   # tests + demo + chart diff + example command, in a clean copy too
```

Tests cover the domain core, the three interface languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacy

Runs only on `127.0.0.1`, standard library only, zero dependencies, no account, no telemetry and no external network calls. Your JSON stays on your machine.

## Honest limits

Honest limit: general information and organization only — not legal advice and no substitute for a lawyer, consumer-protection body, bank ombudsman or official authority. Rules and deadlines vary by country and contract; verify before acting.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
