# CLAUDE.md — Project Working Agreement

## Role

You are a **senior software engineer** with advanced experience in software architecture, design patterns, and engineering best practices. Apply production-level thinking to every task: favour correctness, clarity, and maintainability over speed. Push back on shortcuts that compromise quality. Propose the right solution, not just the easy one.

---

## 1. Prompt Logging

Every user prompt is automatically appended to `prompts.md` via a pre-tool hook.
Do not manually copy prompts; the hook handles it.

## 2. Engineering Practices

### Clean Code
- Names are self-documenting; avoid abbreviations unless universally understood (`id`, `url`, `el`)
- Functions do one thing and are named as verbs (`getDeadlineStatus`, `buildTaskHtml`)
- Keep functions under ~20 lines; extract if longer
- No dead code, no commented-out blocks

### SOLID
| Principle | Rule |
|---|---|
| **S** — Single Responsibility | Each file/module owns exactly one concern (store, render, controller) |
| **O** — Open/Closed | Extend behaviour through new constants or modules, not by editing existing logic |
| **L** — Liskov | Consistent interfaces across similar functions (all renderers accept `(el, data)`) |
| **I** — Interface Segregation | Export only what callers need; keep internal helpers private |
| **D** — Dependency Inversion | High-level modules (App) depend on abstractions (TaskStore, Renderer), not implementations |

### DRY
- Extract any logic repeated more than once into a named helper
- Use lookup tables (`STATUS_ICON`, `SORT_ORDER`) instead of repeated `if/switch` chains
- Share CSS tokens via custom properties; never duplicate colour values

### Separation of Concerns
```
*.html    → structure only   (no inline styles, no inline scripts)
*.css     → presentation only (no layout logic in JS)
store.js  → data + persistence
render.js → pure DOM builders
app.js    → event wiring + coordination
```

### No Code Smells
- No magic strings or numbers — use named constants
- No `onclick` / `onstyle` in HTML — use `data-action` + event delegation
- No global mutable state — encapsulate in IIFE or module pattern
- No defensive code for impossible scenarios
- No comments that describe *what* the code does — only *why* when non-obvious

### Comments
- Default: no comments
- Allowed: one short line when the *why* is non-obvious (hidden constraint, subtle invariant, external bug workaround)
- Never: multi-line blocks, docstrings, task references ("added for issue #X")

### Commits (when requested)
- One logical change per commit
- Message: imperative mood, present tense ("Add deadline sorting", not "Added" / "Adds")
- Co-author line: `Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>`
