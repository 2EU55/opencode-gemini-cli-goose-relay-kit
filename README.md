# OpenCode / Gemini CLI / Block Goose Relay Fixer Kit

Zero-dependency local troubleshooting CLI, URL normalizer, and sanitized config templates for fixing **404 duplicate `/v1/v1`**, **400 invalid model alias**, and **empty `base_url`** errors when connecting OpenCode, Gemini CLI, or Block Goose to third-party relays (zero API key upload).

> **2026-12-12 Live Reachability Snapshot (`alive.json`)**: **776** monitored third-party relays — **356** stable reachable, **7** newly unreachable this week, **410** consecutive outage alerts, **3** insufficient evidence.
> **Boundary Statement**: Official homepage reachability does **not** guarantee API call success, billing consistency, or fund safety; a single outage does not equal runaway. Never paste real API keys into any web tool or issue tracker.

## Quick Entry (Core Tools)

- **Workflow & Client Relay Configurator**: [jvlangai.com/tools/workflow-relay-config](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_campaign=g1030-18)
- **Live Reachability Board (check before recharge)**: [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github&utm_campaign=g1030-18)
- **Balance-to-CNY Converter**: [jvlangai.com/guides/api-cost#calculator](https://jvlangai.com/guides/api-cost?utm_source=github&utm_campaign=g1030-18#calculator)
- **Relay Rate & Multiplier Auditor**: [jvlangai.com/tools/relay-rate-auditor](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_campaign=g1030-18)

## Keyless 400 / 404 Troubleshooting Matrix

| Client | Common Symptom | Root Cause | Local Fix (No Real Key Needed) |
| :--- | :--- | :--- | :--- |
| **OpenCode** | `404 /v1/v1/chat/completions` or `/v1/responses` not found | Appended `/v1/chat/completions` or duplicate `/v1` in `baseURL` | Use `@ai-sdk/openai-compatible` with a single trailing `/v1` (e.g. `https://example-relay.com/v1`) |
| **Gemini CLI** | `400 Invalid model alias` or `404` on custom relay | Auto alias not mapped on relay, or trailing `/v1` left in `GOOGLE_GEMINI_BASE_URL` | Set explicit `GEMINI_MODEL=<relay-model-id>` and strip trailing `/v1` from `GOOGLE_GEMINI_BASE_URL` |
| **Block Goose** | `404` empty `base_url` or unsupported `reasoning_effort` rejected | `OPENAI_HOST` includes `/v1` or non-thinking model receives reasoning params | Set `OPENAI_HOST=https://example-relay.com` (no `/v1`), `OPENAI_BASE_PATH=v1/chat/completions`, disable unsupported reasoning params |

## Zero-Dependency MIT CLI (Node 18+)

```bash
# Diagnose client-specific 400/404 relay config issues
node scripts/agent-relay-fixer.mjs diagnose opencode 404
node scripts/agent-relay-fixer.mjs diagnose gemini-cli 400
node scripts/agent-relay-fixer.mjs diagnose goose 404

# Normalize any relay URL into exact OpenCode / Gemini CLI / Goose fields
node scripts/agent-relay-fixer.mjs normalize https://example-relay.com/v1/chat/completions

# Fetch live 4-category reachability counts from alive.json
node scripts/agent-relay-fixer.mjs check-alive
```

## Included Files

- `scripts/agent-relay-fixer.mjs` — Node 18+ local error diagnoser, URL normalizer & live `alive.json` reader
- `templates/` — Sanitized OpenCode, Gemini CLI & Block Goose config templates (placeholder keys only)
- `dart-pkg/` & `mod.ts` — Read-only Dart / Deno URL helper skeletons
- Existing static editions: [ZH](https://2eu55.github.io/opencode-gemini-cli-goose-relay-kit/) · [EN](https://2eu55.github.io/opencode-gemini-cli-goose-relay-kit/en.html) · [EU](https://2eu55.github.io/opencode-gemini-cli-goose-relay-kit/eea-eu.html) · [DE](https://2eu55.github.io/opencode-gemini-cli-goose-relay-kit/eea-de.html) · [FR](https://2eu55.github.io/opencode-gemini-cli-goose-relay-kit/eea-fr.html)

## Disclosure & Contact

- Remote read-only HTTP MCP endpoint: `https://jvlangai.com/mcp`
- Directory ranking and reachability status are independent of sponsorship; commercial placements are explicitly labeled on-site.
- Managed accounts & direct top-up reference: [jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github&utm_campaign=g1030-18) (WeChat ID: `Fi1oveafs`, nickname `2EU5`).

## License

MIT
