---
name: gitnexus-area-config
description: "Skill for the Config area of project-template. 4 symbols across 2 files."
---

# Config

4 symbols | 2 files | Cohesion: 100%

## When to Use

- Working with code in `config/`
- Understanding how normalizeBase, readEnv, vite.config work
- Modifying config-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `config/env.ts` | httpAddress, normalizeBase, readEnv |
| `vite.config.ts` | vite.config |

## Entry Points

Start here when exploring this area:

- **`normalizeBase`** (Function) — `config/env.ts:1`
- **`readEnv`** (Function) — `config/env.ts:18`
- **`vite.config`** (Function) — `vite.config.ts:11`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `normalizeBase` | Function | `config/env.ts` | 1 |
| `readEnv` | Function | `config/env.ts` | 18 |
| `vite.config` | Function | `vite.config.ts` | 11 |
| `httpAddress` | Function | `config/env.ts` | 8 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `Vite.config → HttpAddress` | intra_community | 3 |
| `Vite.config → NormalizeBase` | intra_community | 3 |

## How to Explore

1. `context({name: "normalizeBase"})` — see callers and callees
2. `query({search_query: "config"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
