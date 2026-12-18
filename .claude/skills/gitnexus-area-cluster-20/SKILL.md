---
name: gitnexus-area-cluster-20
description: "Skill for the Cluster_20 area of project-template. 17 symbols across 1 files."
---

# Cluster_20

17 symbols | 1 files | Cohesion: 89%

## When to Use

- Working with code in `src/`
- Understanding how getErrorCauseChain, getErrorMessage, getRootCause work
- Modifying cluster_20-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/error.ts` | assertPositiveSafeInteger, getBooleanProperty, getErrorCauseChain, getErrorMessage, getRootCause (+12) |

## Entry Points

Start here when exploring this area:

- **`getErrorCauseChain`** (Function) — `src/utils/error.ts:284`
- **`getErrorMessage`** (Function) — `src/utils/error.ts:256`
- **`getRootCause`** (Function) — `src/utils/error.ts:309`
- **`isError`** (Function) — `src/utils/error.ts:168`
- **`isErrorLike`** (Function) — `src/utils/error.ts:191`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `getErrorCauseChain` | Function | `src/utils/error.ts` | 284 |
| `getErrorMessage` | Function | `src/utils/error.ts` | 256 |
| `getRootCause` | Function | `src/utils/error.ts` | 309 |
| `isError` | Function | `src/utils/error.ts` | 168 |
| `isErrorLike` | Function | `src/utils/error.ts` | 191 |
| `isErrorWithCode` | Function | `src/utils/error.ts` | 208 |
| `isErrorWithName` | Function | `src/utils/error.ts` | 200 |
| `toError` | Function | `src/utils/error.ts` | 225 |
| `assertPositiveSafeInteger` | Function | `src/utils/error.ts` | 672 |
| `getBooleanProperty` | Function | `src/utils/error.ts` | 609 |
| `getStatusCodeProperty` | Function | `src/utils/error.ts` | 617 |
| `getStringProperty` | Function | `src/utils/error.ts` | 601 |
| `isObjectRecord` | Function | `src/utils/error.ts` | 638 |
| `isStatusCode` | Function | `src/utils/error.ts` | 648 |
| `readErrorCause` | Function | `src/utils/error.ts` | 597 |
| `readProperty` | Function | `src/utils/error.ts` | 622 |
| `serializeErrorValue` | Function | `src/utils/error.ts` | 406 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `SanitizeErrorDetails → ReadProperty` | cross_community | 4 |
| `SanitizeErrorDetails → IsObjectRecord` | cross_community | 4 |
| `Constructor → IsStatusCode` | cross_community | 3 |

## How to Explore

1. `context({name: "getErrorCauseChain"})` — see callers and callees
2. `query({search_query: "cluster_20"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
