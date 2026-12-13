# roConta.ro Official MCP Server (`roconta-mcp`)

Official [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server for **[roConta.ro](https://roconta.ro)** — the Romanian accounting, RO e-Factura ANAF SPV, invoicing & inventory platform.

- **Remote MCP Endpoint (Streamable HTTP / JSON-RPC 2.0):** `https://roconta.ro/mcp`
- **Discovery Manifest:** `https://roconta.ro/.well-known/mcp.json`
- **OpenAPI 3.1 Spec:** `https://roconta.ro/openapi.json`
- **Developer Docs:** `https://roconta.ro/api-docs`

---

## Quick Connect

### 0. One-Command AI Agent Plugin Install (Gemini / Claude / OpenAI Codex / Cursor)
- **Google Gemini CLI (Official Extensions Gallery):**
  ```bash
  gemini extensions install https://github.com/irstefan-ai/roconta-mcp
  ```
- **Anthropic Claude Code:**
  ```bash
  /plugin marketplace add irstefan-ai/roconta-mcp
  ```
- **OpenAI Codex CLI:**
  ```bash
  codex plugin marketplace add irstefan-ai/roconta-mcp
  ```
- **Universal Agent Skills (`skills.sh` / Cursor / Windsurf / Antigravity):**
  ```bash
  npx skills add irstefan-ai/roconta-mcp
  ```

### 1. Remote HTTP (Recommended — zero install)

**Claude Code / CLI:**
```bash
# Public mode (free Romanian 2026 tax calculators & CAEN detector — no API key required)
claude mcp add --transport http roconta https://roconta.ro/mcp

# Authenticated mode (connected to your Romanian company)
claude mcp add --transport http roconta https://roconta.ro/mcp \
  --header "X-RoConta-Api-Key: rc_live_YOUR_KEY"
```

**Cursor / Windsurf / Antigravity / MCP HTTP clients:**
```json
{
  "mcpServers": {
    "roconta": {
      "url": "https://roconta.ro/mcp",
      "headers": {
        "X-RoConta-Api-Key": "rc_live_YOUR_KEY"
      }
    }
  }
}
```

### 2. Local Stdio Bridge (`npx roconta-mcp`)

For clients that require a local `stdio` MCP server (e.g. Claude Desktop):
```json
{
  "mcpServers": {
    "roconta": {
      "command": "npx",
      "args": ["-y", "roconta-mcp"],
      "env": {
        "ROCONTA_API_KEY": "rc_live_YOUR_KEY"
      }
    }
  }
}
```
*(Omit `ROCONTA_API_KEY` to use the 4 free public calculators without an account.)*

---

## Available Tools (13 Total)

### Public Tools (Free, No API Key Required — Exact BigInt 2026 Math)
| Tool | Mode | Description |
| --- | --- | --- |
| `calculate_pfa_taxes_2026` | Read-only | Exact Romanian PFA / II / IF / PFI D212 2026 calculation: CAS 25% (12/24 min wages), CASS 10% (6–72 min wages cap, with CIM employee/pensioner floor exemption), 10% income tax & net in pocket |
| `compare_srl_micro_vs_profit_2026` | Read-only | Deterministic 2026 comparison: SRL Micro 1% (with mandatory 1 CIM) vs. SRL Profit 16% + Dividends (16% standard in 2026 per Law 141/2025 + CASS tiers) vs. PFA Sistem Real |
| `calculate_auto_margin_vat_art312` | Read-only | Exact Romanian Art. 312 second-hand car margin VAT (21% in 2026, no negative VAT on loss) vs. normal VAT |
| `detect_ro_caen_specializations` | Read-only | Auto-detect accounting specialization & suggested invoice series from Romanian CAEN Rev. 2 / Rev. 3 code |

### Authenticated Company Tools (`X-RoConta-Api-Key` or `Authorization: Bearer rc_live_...`)
| Tool | Mode | Description |
| --- | --- | --- |
| `get_company_profile` | Read-only | Company CUI, legal name, VAT/SRL/PFA regime & active invoice series |
| `list_invoices` | Read-only | Filter issued invoices by period, series, payment status, ANAF SPV status or search |
| `get_invoice` | Read-only | Full invoice detail including line items, payments and 5-working-day ANAF SPV deadline |
| `list_clients` | Read-only | Search and list company partners/clients |
| `list_stocks` | Read-only | Current warehouses and product SKU/EAN stock levels |
| `get_receivables_and_spv_alerts` | Read-only | Unpaid/overdue 4111 receivables + urgent ANAF RO e-Factura 5-working-day deadline alerts |
| `get_trial_balance_summary` | Read-only | OMFP 1802 Trial Balance summary with exact 4-equality verification |
| `issue_invoice` | Write (idempotent) | Issue & auto-book a new invoice (`request_id` idempotent; does NOT auto-submit to ANAF SPV) |
| `upsert_client` | Write (idempotent) | Create or update a client in the company directory |

## MCP Resources (3)
- `roconta://docs/overview` — Platform overview & transparent pricing (0 RON Free Start / 35 RON/mo)
- `roconta://docs/fiscal-thresholds-2026` — Romanian 2026 fiscal thresholds reference
- `roconta://docs/openapi` — Full OpenAPI 3.1.0 specification

## Security
- API keys (`rc_live_...`) are generated per company inside **roConta.ro → Contabilitate → Integrări & API**, stored exclusively as SHA-256 hashes, and strictly isolated to a single CUI.
- No destructive actions (no company deletion, no period closing, no unauthorized ANAF SPV submissions).

## License
MIT © 2026 [roConta.ro](https://roconta.ro)
