---
name: gitnexus-area-cluster-0
description: "Skill for the Cluster_0 area of project-template. 8 symbols across 1 files."
---

# Cluster_0

8 symbols | 1 files | Cohesion: 90%

## When to Use

- Working with code in `src/`
- Understanding how deserializeError, toPublicError, wrapError work
- Modifying cluster_0-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/error.ts` | AppError, assertNonBlankString, assertOptionalStatusCode, deserializeError, deserializeErrorValue (+3) |

## Entry Points

Start here when exploring this area:

- **`deserializeError`** (Function) — `src/utils/error.ts:334`
- **`toPublicError`** (Function) — `src/utils/error.ts:344`
- **`wrapError`** (Function) — `src/utils/error.ts:271`
- **`AppError`** (Class) — `src/utils/error.ts:143`
- **`constructor`** (Method) — `src/utils/error.ts:150`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `AppError` | Class | `src/utils/error.ts` | 143 |
| `deserializeError` | Function | `src/utils/error.ts` | 334 |
| `toPublicError` | Function | `src/utils/error.ts` | 344 |
| `wrapError` | Function | `src/utils/error.ts` | 271 |
| `constructor` | Method | `src/utils/error.ts` | 150 |
| `assertNonBlankString` | Function | `src/utils/error.ts` | 666 |
| `assertOptionalStatusCode` | Function | `src/utils/error.ts` | 657 |
| `deserializeErrorValue` | Function | `src/utils/error.ts` | 543 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `Constructor → IsStatusCode` | cross_community | 3 |

## How to Explore

1. `context({name: "deserializeError"})` — see callers and callees
2. `query({search_query: "cluster_0"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
