# Hero Copy Cluster Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Consolidate all homepage identity, headline, and recruiting copy into one left-aligned information cluster without covering the video subject.

**Architecture:** Simplify `Hero.jsx` by moving the name and recruiting details inside `.hero-message` and removing the separate top-center and right-side blocks. Update only the Hero layout CSS; video playback and all other sections remain unchanged.

**Tech Stack:** React 19, Vite 6, Vitest, Testing Library, CSS

---

### Task 1: Define the consolidated Hero structure

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write the failing structure test**

Add a test that requires one `.hero-copy-cluster`, with the name, status, headline, role, and location inside it. Assert that `.hero-lockup` and `.hero-opportunity` no longer exist.

```jsx
it('consolidates hero copy into one left-side information cluster', () => {
  const { container } = render(<App />)
  const cluster = container.querySelector('.hero-copy-cluster')

  expect(cluster).toHaveTextContent('WANG XIAOCONG')
  expect(cluster).toHaveTextContent('TECHNICAL THINKER')
  expect(cluster).toHaveTextContent('把复杂技术')
  expect(cluster).toHaveTextContent('南开大学硕士')
  expect(container.querySelector('.hero-lockup')).not.toBeInTheDocument()
  expect(container.querySelector('.hero-opportunity')).not.toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests and confirm RED**

Run `pnpm test -- --run`.

Expected: FAIL because `.hero-copy-cluster` is absent and the two separate blocks still exist.

### Task 2: Consolidate the Hero markup and styling

**Files:**
- Modify: `src/components/Hero.jsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Move all copy into `.hero-copy-cluster`**

Place the name, status, headline, role, and location inside `.hero-message.hero-copy-cluster`. Remove `.hero-lockup` and `.hero-opportunity`.

- [ ] **Step 2: Create the compact left-side layout**

Make `.hero-content` left-aligned and bottom-aligned. Limit the cluster width to approximately 760px, set the name above the status, retain the large two-line headline, and place recruiting details beneath a short divider.

- [ ] **Step 3: Strengthen only the left video scrim**

Adjust `.hero-scrim` so the left 45% has slightly stronger darkness while the center and right remain open for the aircraft.

- [ ] **Step 4: Preserve responsive behavior**

At 1000px and 620px breakpoints, widen the cluster, reduce name letter spacing, and keep recruiting details directly under the headline.

- [ ] **Step 5: Run tests and confirm GREEN**

Run `pnpm test -- --run`.

Expected: all tests pass.

### Task 3: Verify the result

**Files:**
- Verify: `src/components/Hero.jsx`
- Verify: `src/styles.css`
- Verify: `dist/`

- [ ] **Step 1: Run `pnpm build`**

Expected: Vite exits with code 0.

- [ ] **Step 2: Inspect `http://127.0.0.1:4173/`**

Verify one primary text cluster, unobstructed video subject, working 10–21 second loop, vertical scrolling, no horizontal overflow, and empty browser warning/error logs.

- [ ] **Step 3: Record completion**

Git integration is unavailable in the current workspace. Preserve the verified files and report exact results.
