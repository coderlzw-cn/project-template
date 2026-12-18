---
name: gitnexus-area-cluster-22
description: "Skill for the Cluster_22 area of project-template. 4 symbols across 1 files."
---

# Cluster_22

4 symbols | 1 files | Cohesion: 100%

## When to Use

- Working with code in `src/`
- Understanding how attachStorageEvent, detachStorageEvent, destroy work
- Modifying cluster_22-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/storage.ts` | attachStorageEvent, detachStorageEvent, destroy, subscribe |

## Entry Points

Start here when exploring this area:

- **`attachStorageEvent`** (Function) — `src/utils/storage.ts:338`
- **`detachStorageEvent`** (Function) — `src/utils/storage.ts:344`
- **`destroy`** (Method) — `src/utils/storage.ts:407`
- **`subscribe`** (Method) — `src/utils/storage.ts:395`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `attachStorageEvent` | Function | `src/utils/storage.ts` | 338 |
| `detachStorageEvent` | Function | `src/utils/storage.ts` | 344 |
| `destroy` | Method | `src/utils/storage.ts` | 407 |
| `subscribe` | Method | `src/utils/storage.ts` | 395 |

## How to Explore

1. `context({name: "attachStorageEvent"})` — see callers and callees
2. `query({search_query: "cluster_22"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
