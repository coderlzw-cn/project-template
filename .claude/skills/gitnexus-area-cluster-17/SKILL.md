---
name: gitnexus-area-cluster-17
description: "Skill for the Cluster_17 area of project-template. 8 symbols across 1 files."
---

# Cluster_17

8 symbols | 1 files | Cohesion: 82%

## When to Use

- Working with code in `src/`
- Understanding how assertCookieName, readRaw, reportError work
- Modifying cluster_17-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/cookie.ts` | assertCookieName, readRaw, reportError, resolveDocument, toCookieName (+3) |

## Entry Points

Start here when exploring this area:

- **`assertCookieName`** (Function) — `src/utils/cookie.ts:98`
- **`readRaw`** (Function) — `src/utils/cookie.ts:255`
- **`reportError`** (Function) — `src/utils/cookie.ts:218`
- **`resolveDocument`** (Function) — `src/utils/cookie.ts:230`
- **`toCookieName`** (Function) — `src/utils/cookie.ts:241`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `assertCookieName` | Function | `src/utils/cookie.ts` | 98 |
| `readRaw` | Function | `src/utils/cookie.ts` | 255 |
| `reportError` | Function | `src/utils/cookie.ts` | 218 |
| `resolveDocument` | Function | `src/utils/cookie.ts` | 230 |
| `toCookieName` | Function | `src/utils/cookie.ts` | 241 |
| `parseCookieHeader` | Function | `src/utils/cookie.ts` | 185 |
| `get` | Method | `src/utils/cookie.ts` | 294 |
| `has` | Method | `src/utils/cookie.ts` | 334 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `Get → OnError` | intra_community | 5 |
| `Has → OnError` | intra_community | 5 |
| `Remove → OnError` | cross_community | 5 |
| `Get → Document` | intra_community | 4 |
| `Get → AssertCookieName` | intra_community | 4 |
| `Has → Document` | intra_community | 4 |
| `Has → AssertCookieName` | intra_community | 4 |
| `Remove → Document` | cross_community | 4 |
| `Get → ParseCookieHeader` | intra_community | 3 |
| `Has → ParseCookieHeader` | intra_community | 3 |

## How to Explore

1. `context({name: "assertCookieName"})` — see callers and callees
2. `query({search_query: "cluster_17"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
