---
name: gitnexus-area-cluster-16
description: "Skill for the Cluster_16 area of project-template. 9 symbols across 1 files."
---

# Cluster_16

9 symbols | 1 files | Cohesion: 82%

## When to Use

- Working with code in `src/`
- Understanding how assertCookieAttributes, resolveAttributes, writeRaw work
- Modifying cluster_16-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/utils/cookie.ts` | assertCookieAttributes, resolveAttributes, writeRaw, hasInvalidAttributeCharacter, isValidCookieDomain (+4) |

## Entry Points

Start here when exploring this area:

- **`assertCookieAttributes`** (Function) — `src/utils/cookie.ts:125`
- **`resolveAttributes`** (Function) — `src/utils/cookie.ts:247`
- **`writeRaw`** (Function) — `src/utils/cookie.ts:266`
- **`hasInvalidAttributeCharacter`** (Function) — `src/utils/cookie.ts:103`
- **`isValidCookieDomain`** (Function) — `src/utils/cookie.ts:110`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `assertCookieAttributes` | Function | `src/utils/cookie.ts` | 125 |
| `resolveAttributes` | Function | `src/utils/cookie.ts` | 247 |
| `writeRaw` | Function | `src/utils/cookie.ts` | 266 |
| `hasInvalidAttributeCharacter` | Function | `src/utils/cookie.ts` | 103 |
| `isValidCookieDomain` | Function | `src/utils/cookie.ts` | 110 |
| `resolveDefaultSecure` | Function | `src/utils/cookie.ts` | 94 |
| `serializeAttributes` | Function | `src/utils/cookie.ts` | 164 |
| `remove` | Method | `src/utils/cookie.ts` | 337 |
| `set` | Method | `src/utils/cookie.ts` | 316 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `Remove → OnError` | cross_community | 5 |
| `Remove → HasInvalidAttributeCharacter` | intra_community | 4 |
| `Remove → IsValidCookieDomain` | intra_community | 4 |
| `Set → HasInvalidAttributeCharacter` | intra_community | 4 |
| `Set → IsValidCookieDomain` | intra_community | 4 |
| `Remove → Document` | cross_community | 4 |
| `Remove → ResolveDefaultSecure` | intra_community | 3 |
| `Remove → SerializeAttributes` | intra_community | 3 |
| `Set → ResolveDefaultSecure` | intra_community | 3 |
| `Set → SerializeAttributes` | intra_community | 3 |

## How to Explore

1. `context({name: "assertCookieAttributes"})` — see callers and callees
2. `query({search_query: "cluster_16"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
