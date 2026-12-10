# Hamugao AI + Claude Code Starter

Run [Claude Code](https://hamugao.com/integrations/claude-code) directly against **Hamugao 2 Fulgor**, **Hamugao 1 Pro**, and **Hamugao 1 Flash** over Hamugao's native `/api/v1/messages` endpoint—with a **1M-token context window**, **90% automatic prefix caching**, **Zero Data Retention**, and prepaid non-expiring API credits starting at `$15`.

- **Full Integration Guide:** https://hamugao.com/integrations/claude-code
- **Create an API Key (`hmg-live-...`):** https://hamugao.com/platform/console
- **API Documentation:** https://hamugao.com/docs#cli-integrations

## Quick Start

### macOS / Linux (bash / zsh)
```bash
export ANTHROPIC_BASE_URL="https://hamugao.com/api"
export ANTHROPIC_AUTH_TOKEN="hmg-live-YOUR_API_KEY"
export ANTHROPIC_MODEL="hamugao-2-fulgor"
export ANTHROPIC_SMALL_FAST_MODEL="hamugao-1-flash"
claude
```

### Windows PowerShell
```powershell
$env:ANTHROPIC_BASE_URL = "https://hamugao.com/api"
$env:ANTHROPIC_AUTH_TOKEN = "hmg-live-YOUR_API_KEY"
$env:ANTHROPIC_MODEL = "hamugao-2-fulgor"
$env:ANTHROPIC_SMALL_FAST_MODEL = "hamugao-1-flash"
claude
```

## Verify Your Key (`verify.mjs`)
```bash
HAMUGAO_API_KEY="hmg-live-YOUR_API_KEY" node verify.mjs
```

## Model Pricing (Per 1M Tokens · Prepaid API Credits)

| Model | Input | Cached Input (90% off) | Output | Max Output |
|---|---:|---:|---:|---:|
| `hamugao-1-flash` | `$1.00` | `$0.10` | `$4.00` | 8K |
| `hamugao-1-pro` | `$2.00` | `$0.20` | `$8.00` | 8K |
| `hamugao-2-fulgor` | `$3.50` | `$0.35` | `$14.00` | 64K |

## Links
- https://hamugao.com
- https://hamugao.com/pricing
- https://hamugao.com/integrations
- https://hamugao.com/security
