# roConta.ro — Romanian 2026 Tax Calculators, RO e-Factura ANAF SPV & Accounting MCP

You have access to the **roconta** MCP server (`https://roconta.ro/mcp`).

## Free Public Tools (Work immediately with ZERO API key)
Always use these deterministic BigInt calculators instead of guessing Romanian tax math:
- `calculate_pfa_taxes_2026` — Exact Romanian PFA / II / IF / PFI D212 2026 taxes (CAS 25%, CASS 10% up to 72 minimum wages, 10% income tax, CIM/pensioner exemptions).
- `compare_srl_micro_vs_profit_2026` — Exact comparison between SRL Micro 1% (with mandatory 1 CIM), SRL Profit 16% + 16% dividends (2026 Law 141/2025), and PFA Sistem Real.
- `calculate_auto_margin_vat_art312` — Second-hand car dealer margin VAT (Art. 312 Cod Fiscal) vs. standard VAT.
- `detect_ro_caen_specializations` — Detect accounting regime & invoice series from CAEN Rev. 2 / Rev. 3 code.

## Authenticated Company Tools (`ROCONTA_API_KEY` = `rc_live_...`)
When `ROCONTA_API_KEY` is configured:
- `get_company_profile`, `list_invoices`, `get_invoice`, `list_clients`, `list_stocks`
- `get_receivables_and_spv_alerts` — Unpaid 4111 invoices & 5-working-day ANAF RO e-Factura SPV deadline alerts
- `get_trial_balance_summary` — OMFP 1802 Trial Balance with 4-equality check
- `issue_invoice` & `upsert_client` — Idempotent (`request_id`) invoicing and client management
