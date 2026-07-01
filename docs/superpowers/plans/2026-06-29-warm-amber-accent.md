# Warm Amber Accent Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the visible fluorescent-green accent system with a restrained warm-amber palette while preserving layout, content, and interaction behavior.

**Architecture:** Keep the change centralized in the existing CSS design tokens so all sections inherit the new palette consistently. Add a source-level regression test that prevents the former green tokens and glow values from returning, then verify the rendered page for overflow and browser warnings.

**Tech Stack:** React 19, Vite 6, Vitest, Testing Library, CSS

---

### Task 1: Add the accent-palette regression test

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write the failing test**

Add a test that reads `src/styles.css` and asserts that the former fluorescent-green tokens are absent while the approved warm-amber tokens are present:

```jsx
import { readFileSync } from 'node:fs'

it('uses the warm amber accent palette instead of fluorescent green', () => {
  const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8')

  expect(css).toContain('--amber: #d4a96a')
  expect(css).toContain('--amber-bright: #e1bd84')
  expect(css).not.toContain('#a9f59d')
  expect(css).not.toContain('169,245,157')
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run:

```powershell
pnpm test -- --run
```

Expected: the new palette test fails because `--amber-bright` is missing and the former green values still exist.

### Task 2: Replace the global accent system

**Files:**
- Modify: `src/styles.css`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Replace the design tokens**

Define the approved palette at `:root`:

```css
--amber: #d4a96a;
--amber-bright: #e1bd84;
--amber-deep: #57452f;
--green: var(--amber);
--green-deep: var(--amber-deep);
```

Keeping the existing semantic aliases avoids unrelated selector churn while changing every current accent consumer consistently.

- [ ] **Step 2: Replace literal green glow values**

Convert literal green RGB shadows such as:

```css
rgba(169,245,157,.55)
```

to restrained amber equivalents:

```css
rgba(212,169,106,.38)
```

Use `var(--amber-bright)` for the highlighted sentence in the About section and `var(--amber)` for labels, nodes, hover states, and numbering.

- [ ] **Step 3: Tune the contact button contrast**

Use the warm amber background with a dark neutral foreground:

```css
.contact-actions a:first-child {
  background: var(--amber);
  color: #17130e;
  border-color: var(--amber);
}
```

- [ ] **Step 4: Run tests to verify green**

Run:

```powershell
pnpm test -- --run
```

Expected: all 8 existing tests plus the new palette regression test pass.

### Task 3: Build and visually verify

**Files:**
- Verify: `src/styles.css`
- Verify: `dist/`

- [ ] **Step 1: Run the production build**

Run:

```powershell
pnpm build
```

Expected: Vite exits with code 0 and writes the production bundle to `dist/`.

- [ ] **Step 2: Inspect the rendered site**

Open `http://127.0.0.1:4173/` and verify:

- Homepage, About, Education, Projects, Strengths, and Contact use the same warm-amber accent.
- No fluorescent-green text, dots, glow, or buttons remain.
- Main copy remains fog white and secondary copy remains muted.
- `document.documentElement.scrollWidth` equals `document.documentElement.clientWidth`.
- Browser warning and error logs are empty.

- [ ] **Step 3: Record completion**

Git is unavailable in the current workspace environment, so no commit step is possible. Preserve the tested files in the workspace and report the exact test, build, and browser-verification results.
