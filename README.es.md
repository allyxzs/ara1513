# ARA 1513 — Derechos del Pasajero Aéreo

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1513 logo">

> Planifica qué reclamar tras un retraso o cancelación: bandas de retraso, gastos y documentos a guardar.

## Qué hace

**Derechos del Pasajero Aéreo** (TypeScript, local-first) — flight delay and cancellation rights planner. UI metaphor: *departure board rights*, accent `#818cf8`, dark premium glass dashboard. The web interface is complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector and the preference saved in `localStorage`.

## Captura de la interfaz

![print](assets/print.png)

## Demostración determinista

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

## Gráfico

![chart](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1513 serve          # http://127.0.0.1:15130
./bin/ara1513 --version
make check
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1513","porta":15130}`
- `GET /api/demo` → deterministic demo result (reference date 2026-12-18, fictional data)
- `POST /api/rights` → JSON body like `exemplo/voos.json`

## Pruebas

```bash
make check   # tests + demo + chart diff + example command, in a clean copy too
```

Tests cover the domain core, the three interface languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacidad

Se ejecuta solo en `127.0.0.1`, solo biblioteca estándar, cero dependencias, sin cuenta, sin telemetría y sin llamadas externas. Tu JSON queda en tu máquina.

## Límites honestos

Límite honesto: solo información general y organización — no es asesoramiento legal ni sustituye a un abogado, organismo de protección al consumidor, defensor del cliente bancario o autoridad oficial. Las reglas y plazos varían por país y contrato; verifica antes de actuar.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
