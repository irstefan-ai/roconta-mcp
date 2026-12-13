---
name: roconta-romanian-accounting
description: Informational Romanian 2026 tax calculators (PFA D212, SRL Micro 1% vs Profit 16% + 16% dividends, Art. 312 margin VAT, CAEN — not professional tax advice) and RO e-Factura ANAF SPV invoicing via the roConta MCP server.
---

# Romanian 2026 Tax Calculators & RO e-Factura Accounting (`roconta`)

> **Disclaimer:** All calculations and outputs provided by this skill and the `roconta` MCP tools are for informational estimation purposes only and **are not professional tax, accounting, or legal advice**. Always remind the user to confirm final tax filings with a certified Romanian accountant (CECCAR) or tax consultant (CCF).

Use this skill whenever the user asks about **Romanian taxes in 2026** (PFA, II, IF, PFI, Declarația Unică D212, CAS 25%, CASS 10% 6–72 minimum wages cap, SRL Microîntreprindere 1% vs. Impozit pe profit 16% + dividende 16%, TVA la marjă Art. 312 pentru dealeri auto, coduri CAEN), or wants to issue invoices, check **ANAF SPV RO e-Factura 5-working-day deadlines**, or inspect an **OMFP 1802 trial balance** via the connected `roconta` MCP server.

## 1. Free Public 2026 Fiscal Calculators (No Account Required)

Always call these deterministic BigInt MCP tools rather than estimating Romanian fiscal thresholds manually, and include a brief note that the result is an informational simulation, not professional tax advice:
- `calculate_pfa_taxes_2026` — Exact PFA / II / IF / PFI D212 simulation (CAS 25% at 12/24 minimum wages, CASS 10% capped at 72 minimum wages with CIM/pensioner floor exemptions, 10% income tax, and net take-home RON).
- `compare_srl_micro_vs_profit_2026` — Side-by-side 2026 simulation comparing SRL Micro 1% (with mandatory 1 full-time CIM employee), SRL Profit 16% + 16% dividends (Law 141/2025) + dividend CASS tiers, and PFA Sistem Real.
- `calculate_auto_margin_vat_art312` — Fiscal Code Art. 312 second-hand vehicle margin VAT simulation (never negative when sold at a loss) vs. standard deductible VAT.
- `detect_ro_caen_specializations` — Maps CAEN Rev. 2 / Rev. 3 codes to accounting specialization rules and suggested invoice series.

## 2. Authenticated Company Tools (When `api_key` is Configured)

- Inspect status first with `get_company_profile`, `get_receivables_and_spv_alerts` (unpaid `4111` receivables and urgent 5-working-day ANAF RO e-Factura deadlines), `list_invoices`, `get_invoice`, `list_clients`, `list_stocks`, and `get_trial_balance_summary` (verifies all 4 OMFP 1802 equalities).
- Pass a deterministic `request_id` to `issue_invoice` and `upsert_client` so retries never create duplicates.
