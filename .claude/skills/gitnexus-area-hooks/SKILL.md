---
name: gitnexus-area-hooks
description: "Skill for the Hooks area of project-template. 16 symbols across 2 files."
---

# Hooks

16 symbols | 2 files | Cohesion: 88%

## When to Use

- Working with code in `src/`
- Understanding how getSystemTheme, resolveTheme, resetTheme work
- Modifying hooks-related functionality

## Key Files

| File | Symbols |
|------|---------|
| `src/hooks/useTheme.ts` | getSystemTheme, resolveTheme, resetTheme, resolvedTheme, setThemeMode (+6) |
| `src/hooks/useLanguage.ts` | apply, reset, resetLanguage, select, setLanguage |

## Entry Points

Start here when exploring this area:

- **`getSystemTheme`** (Function) — `src/hooks/useTheme.ts:23`
- **`resolveTheme`** (Function) — `src/hooks/useTheme.ts:31`
- **`resetTheme`** (Function) — `src/hooks/useTheme.ts:186`
- **`resolvedTheme`** (Function) — `src/hooks/useTheme.ts:123`
- **`setThemeMode`** (Function) — `src/hooks/useTheme.ts:137`

## Key Symbols

| Symbol | Type | File | Line |
|--------|------|------|------|
| `getSystemTheme` | Function | `src/hooks/useTheme.ts` | 23 |
| `resolveTheme` | Function | `src/hooks/useTheme.ts` | 31 |
| `resetTheme` | Function | `src/hooks/useTheme.ts` | 186 |
| `resolvedTheme` | Function | `src/hooks/useTheme.ts` | 123 |
| `setThemeMode` | Function | `src/hooks/useTheme.ts` | 137 |
| `toggleTheme` | Function | `src/hooks/useTheme.ts` | 180 |
| `apply` | Function | `src/hooks/useLanguage.ts` | 20 |
| `reset` | Function | `src/hooks/useLanguage.ts` | 16 |
| `resetLanguage` | Function | `src/hooks/useLanguage.ts` | 39 |
| `select` | Function | `src/hooks/useLanguage.ts` | 15 |
| `setLanguage` | Function | `src/hooks/useLanguage.ts` | 38 |
| `applyTheme` | Function | `src/hooks/useTheme.ts` | 37 |
| `useThemeController` | Function | `src/hooks/useTheme.ts` | 111 |
| `commitThemeMode` | Function | `src/hooks/useTheme.ts` | 129 |
| `saveThemeMode` | Function | `src/hooks/useTheme.ts` | 116 |
| `transition` | Function | `src/hooks/useTheme.ts` | 159 |

## Execution Flows

| Flow | Type | Steps |
|------|------|-------|
| `ResetTheme → GetSystemTheme` | intra_community | 4 |
| `ResetTheme → ApplyTheme` | cross_community | 4 |
| `ResetTheme → SaveThemeMode` | cross_community | 4 |
| `ToggleTheme → GetSystemTheme` | intra_community | 4 |
| `ToggleTheme → ApplyTheme` | cross_community | 4 |
| `ToggleTheme → SaveThemeMode` | cross_community | 4 |
| `ResetLanguage → Reset` | intra_community | 3 |
| `ResetLanguage → Select` | intra_community | 3 |
| `ResolvedTheme → GetSystemTheme` | intra_community | 3 |
| `Transition → ApplyTheme` | intra_community | 3 |

## How to Explore

1. `context({name: "getSystemTheme"})` — see callers and callees
2. `query({search_query: "hooks"})` — find related execution flows
3. Read key files listed above for implementation details
4. `explain({target: "<file or symbol>"})` — persisted taint findings (source→sink data flows), when indexed with `--pdg`
