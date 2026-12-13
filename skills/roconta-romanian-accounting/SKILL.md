---
name: roconta-romanian-accounting
description: Exact Romanian 2026 fiscal calculators (PFA D212 CAS/CASS/income tax, SRL Micro 1% vs. Profit 16% + dividends, second-hand auto margin VAT Art. 312, CAEN Rev. 2/3 specialization) and RO e-Factura ANAF SPV / OMFP 1802 invoicing via the roConta.ro MCP server.
version: 1.1.0
license: MIT
metadata:
  author: roConta.ro
  homepage: https://roconta.ro/api-docs
---

# Romanian 2026 Fiscal Calculators, RO e-Factura ANAF SPV & Accounting (`roconta-mcp`)

Use this skill whenever the user asks about **Romanian taxes in 2026** (PFA, II, IF, PFI, Declarația Unică D212, CAS 25%, CASS 10% 6–72 minimum wages cap, SRL Microîntreprindere 1% vs. Impozit pe profit 16% + dividende 16%, TVA la marjă Art. 312 pentru dealeri auto, coduri CAEN), or wants to issue invoices, check **ANAF SPV RO e-Factura 5-working-day deadlines**, or inspect an **OMFP 1802 trial balance** via **roConta.ro**.

## 1. Primary Workflow — Zero-Key Public Deterministic 2026 Fiscal Calculators

Never estimate Romanian taxes with floating-point approximations or outdated thresholds. Call the **free public MCP tools** on `https://roconta.ro/mcp` (no API key or account required!):

1. **`calculate_pfa_taxes_2026`** — Exact BigInt PFA / II / IF / PFI D212 calculation for 2026:
   - CAS 25% thresholds (12 and 24 gross minimum wages);
   - CASS 10% (6–72 minimum wages cap, automatically accounting for full-time CIM employee / pensioner floor exemptions);
   - 10% income tax and exact net take-home income in RON.
2. **`compare_srl_micro_vs_profit_2026`** — Side-by-side 2026 comparison between:
   - SRL Micro 1% (including mandatory 1 full-time CIM employee cost),
   - SRL Profit 16% + 16% dividend tax (standard for dividends distributed in 2026 per Law 141/2025) + dividend CASS tiers (6 / 12 / 24 minimum wages),
   - PFA Sistem Real.
3. **`calculate_auto_margin_vat_art312`** — Exact Romanian Fiscal Code Art. 312 second-hand vehicle margin VAT calculation (ensuring zero negative VAT when sold at a loss) vs. standard deductible VAT.
4. **`detect_ro_caen_specializations`** — Maps Romanian CAEN Rev. 2 / Rev. 3 codes to accounting specialization rules and suggested invoice series.

### Calling Public Tools Directly via HTTP JSON-RPC (if MCP client is not yet connected)

```bash
curl -sS -X POST https://roconta.ro/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "compare_srl_micro_vs_profit_2026",
      "arguments": {
        "annual_revenue_ron": 350000,
        "annual_expenses_ron": 45000
      }
    }
  }'
```

---

## 2. Authenticated Company Workflow (`ROCONTA_API_KEY` = `rc_live_...`)

When the user connects their company API key (`X-RoConta-Api-Key: rc_live_...`), use the authenticated company tools safely:
- **Read-only diagnostics first:** `get_company_profile`, `get_receivables_and_spv_alerts` (highlights unpaid `4111` receivables and invoices approaching the statutory 5-working-day ANAF RO e-Factura SPV deadline under OUG 89/2025), `list_invoices`, `get_invoice`, `list_clients`, `list_stocks`, and `get_trial_balance_summary` (verifies all 4 OMFP 1802 trial balance equalities).
- **Idempotent writes:** Always pass a deterministic `request_id` to `issue_invoice` and `upsert_client` so retries never create duplicate invoices. Note that `issue_invoice` books the invoice cleanly without auto-transmitting to ANAF SPV before human review.
