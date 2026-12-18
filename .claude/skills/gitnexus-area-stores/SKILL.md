---
name: gitnexus-area-stores
description: "Skill for the Stores area of project-template. 8 symbols across 1 files."
---

# Stores

8 symbols | 1 files | Cohesion: 78%

## When to Use

- Working with code in `src/`
- Understanding how getBrowserLocale, merge work
- Modifying stores-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/stores/app.ts` | defaults, getBrowserLocale, reset, resetLanguage, initialPreferences (+3) |

## Entry Points

Start here when exploring this area:

- **`getBrowserLocale`** (Function) — `src/stores/app.ts:42`
- **`merge`** (Function) — `src/stores/app.ts:152`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `getBrowserLocale` | Function | `src/stores/app.ts` | 42 |
| `merge` | Function | `src/stores/app.ts` | 152 |
| `defaults` | Function | `src/stores/app.ts` | 61 |
| `initialPreferences` | Function | `src/stores/app.ts` | 70 |
| `isThemeMode` | Function | `src/stores/app.ts` | 38 |
| `reset` | Method | `src/stores/app.ts` | 114 |
| `resetLanguage` | Method | `src/stores/app.ts` | 97 |
| `setThemeMode` | Method | `src/stores/app.ts` | 103 |

## How to Explore

1. `context({name: "getBrowserLocale"})` — see callers and callees
2. `query({search_query: "stores"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
