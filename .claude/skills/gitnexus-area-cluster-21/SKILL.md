---
name: gitnexus-area-cluster-21
description: "Skill for the Cluster_21 area of project-template. 4 symbols across 1 files."
---

# Cluster_21

4 symbols | 1 files | Cohesion: 67%

## When to Use

- Working with code in `src/`
- Understanding how getEnumerableKeys, normalizeSensitiveKey, sanitizeErrorDetails work
- Modifying cluster_21-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/error.ts` | getEnumerableKeys, normalizeSensitiveKey, sanitizeErrorDetails, sanitizeErrorValue |

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `getEnumerableKeys` | Function | `src/utils/error.ts` | 630 |
| `normalizeSensitiveKey` | Function | `src/utils/error.ts` | 644 |
| `sanitizeErrorDetails` | Function | `src/utils/error.ts` | 458 |
| `sanitizeErrorValue` | Function | `src/utils/error.ts` | 483 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `SanitizeErrorDetails → ReadProperty` | cross_community | 4 |
| `SanitizeErrorDetails → IsObjectRecord` | cross_community | 4 |
| `SanitizeErrorDetails → GetEnumerableKeys` | intra_community | 3 |

## How to Explore

1. `context({name: "getEnumerableKeys"})` — see callers and callees
2. `query({search_query: "cluster_21"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
