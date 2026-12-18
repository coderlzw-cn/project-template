---
name: gitnexus-area-cluster-23
description: "Skill for the Cluster_23 area of project-template. 19 symbols across 1 files."
---

# Cluster_23

19 symbols | 1 files | Cohesion: 100%

## When to Use

- Working with code in `src/`
- Understanding how emit, fromStorageKey, getNamespaceKeys work
- Modifying cluster_23-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/storage.ts` | emit, fromStorageKey, getNamespaceKeys, handleStorageEvent, readRaw (+14) |

## Entry Points

Start here when exploring this area:

- **`emit`** (Function) — `src/utils/storage.ts:200`
- **`fromStorageKey`** (Function) — `src/utils/storage.ts:152`
- **`getNamespaceKeys`** (Function) — `src/utils/storage.ts:298`
- **`handleStorageEvent`** (Function) — `src/utils/storage.ts:323`
- **`readRaw`** (Function) — `src/utils/storage.ts:157`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `emit` | Function | `src/utils/storage.ts` | 200 |
| `fromStorageKey` | Function | `src/utils/storage.ts` | 152 |
| `getNamespaceKeys` | Function | `src/utils/storage.ts` | 298 |
| `handleStorageEvent` | Function | `src/utils/storage.ts` | 323 |
| `readRaw` | Function | `src/utils/storage.ts` | 157 |
| `readValue` | Function | `src/utils/storage.ts` | 235 |
| `removeRaw` | Function | `src/utils/storage.ts` | 188 |
| `reportError` | Function | `src/utils/storage.ts` | 125 |
| `resolveStorage` | Function | `src/utils/storage.ts` | 137 |
| `serializeAndWrite` | Function | `src/utils/storage.ts` | 212 |
| `toStorageKey` | Function | `src/utils/storage.ts` | 150 |
| `writeRaw` | Function | `src/utils/storage.ts` | 171 |
| `isStoredEnvelope` | Function | `src/utils/storage.ts` | 89 |
| `clear` | Method | `src/utils/storage.ts` | 389 |
| `get` | Method | `src/utils/storage.ts` | 351 |
| `has` | Method | `src/utils/storage.ts` | 379 |
| `keys` | Method | `src/utils/storage.ts` | 386 |
| `remove` | Method | `src/utils/storage.ts` | 382 |
| `set` | Method | `src/utils/storage.ts` | 355 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `HandleStorageEvent → OnError` | intra_community | 6 |
| `Get → OnError` | intra_community | 6 |
| `Has → OnError` | intra_community | 6 |
| `HandleStorageEvent → Storage` | intra_community | 5 |
| `Get → Storage` | intra_community | 5 |
| `Has → Storage` | intra_community | 5 |
| `HandleStorageEvent → ToStorageKey` | intra_community | 3 |
| `HandleStorageEvent → IsStoredEnvelope` | intra_community | 3 |
| `HandleStorageEvent → Migrate` | intra_community | 3 |
| `Clear → FromStorageKey` | intra_community | 3 |

## How to Explore

1. `context({name: "emit"})` — see callers and callees
2. `query({search_query: "cluster_23"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
