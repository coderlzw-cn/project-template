---
name: gitnexus-area-cluster-19
description: "Skill for the Cluster_19 area of project-template. 3 symbols across 1 files."
---

# Cluster_19

3 symbols | 1 files | Cohesion: 80%

## When to Use

- Working with code in `src/`
- Understanding how serializeError work
- Modifying cluster_19-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/error.ts` | assertNonNegativeSafeInteger, resolveSerializeOptions, serializeError |

## Entry Points

Start here when exploring this area:

- **`serializeError`** (Function) — `src/utils/error.ts:320`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `serializeError` | Function | `src/utils/error.ts` | 320 |
| `assertNonNegativeSafeInteger` | Function | `src/utils/error.ts` | 678 |
| `resolveSerializeOptions` | Function | `src/utils/error.ts` | 378 |

## How to Explore

1. `context({name: "serializeError"})` — see callers and callees
2. `query({search_query: "cluster_19"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
