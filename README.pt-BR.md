# ARA 1513 — Direitos do Passageiro Aéreo

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1513 logo">

> Planeje o que pedir após atraso ou cancelamento: faixas de atraso, despesas e documentos para guardar.

## O que faz

**Direitos do Passageiro Aéreo** (TypeScript, local-first) — flight delay and cancellation rights planner. UI metaphor: *departure board rights*, accent `#818cf8`, dark premium glass dashboard. The web interface is complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector and the preference saved in `localStorage`.

## Print da interface

![print](assets/print.png)

## Demonstração determinística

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

## Como rodar

```bash
./bin/ara1513 serve          # http://127.0.0.1:15130
./bin/ara1513 --version
make check
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1513","porta":15130}`
- `GET /api/demo` → deterministic demo result (reference date 2026-12-18, fictional data)
- `POST /api/rights` → JSON body like `exemplo/voos.json`

## Testes

```bash
make check   # tests + demo + chart diff + example command, in a clean copy too
```

Tests cover the domain core, the three interface languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacidade

Roda só em `127.0.0.1`, só biblioteca padrão, zero dependências, sem conta, sem telemetria e sem chamadas externas. Seu JSON fica na sua máquina.

## Limites honestos

Limite honesto: apenas informação geral e organização — não é aconselhamento jurídico e não substitui advogado, órgão de defesa do consumidor, ouvidoria do banco ou autoridade oficial. Regras e prazos variam por país e contrato; verifique antes de agir.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
