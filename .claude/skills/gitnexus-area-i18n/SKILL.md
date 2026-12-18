---
name: gitnexus-area-i18n
description: "Skill for the I18n area of project-template. 4 symbols across 2 files."
---

# I18n

4 symbols | 2 files | Cohesion: 100%

## When to Use

- Working with code in `src/`
- Understanding how matchSupportedLanguage, normalizeLanguage, i18nReady work
- Modifying i18n-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/i18n/constants.ts` | matchSupportedLanguage, normalizeLanguage |
| `src/i18n/index.ts` | i18nReady, setDocumentLanguage |

## Entry Points

Start here when exploring this area:

- **`matchSupportedLanguage`** (Function) — `src/i18n/constants.ts:34`
- **`normalizeLanguage`** (Function) — `src/i18n/constants.ts:55`
- **`i18nReady`** (Function) — `src/i18n/index.ts:64`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `matchSupportedLanguage` | Function | `src/i18n/constants.ts` | 34 |
| `normalizeLanguage` | Function | `src/i18n/constants.ts` | 55 |
| `i18nReady` | Function | `src/i18n/index.ts` | 64 |
| `setDocumentLanguage` | Function | `src/i18n/index.ts` | 15 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `I18nReady → MatchSupportedLanguage` | intra_community | 4 |

## How to Explore

1. `context({name: "matchSupportedLanguage"})` — see callers and callees
2. `query({search_query: "i18n"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
