# Astronaut Hero Video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current homepage video with the astronaut exploration clip, loop 28–45 seconds silently, and present the copy as one balanced bottom information band.

**Architecture:** Reuse the existing Hero video component and change only its segment constants and resource file. Restructure the existing cluster into left and right groups within a shared bottom band; CSS handles cropping, scrim, responsive stacking, and reduced-motion fallback.

**Tech Stack:** React 19, Vite 6, Vitest, Testing Library, CSS, HTML5 video

---

### Task 1: Update the expected playback segment and band structure

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Write failing tests**

Update the video loop test to expect `currentTime = 28` after metadata load and after a `timeUpdate` at 45 seconds. Add assertions that `.hero-copy-band` contains unique `.hero-copy-primary` and `.hero-copy-meta` groups.

- [ ] **Step 2: Run `pnpm test -- --run`**

Expected: FAIL because the current implementation starts at 10 seconds, loops at 21 seconds, and lacks the band groups.

### Task 2: Replace the video and implement the new segment

**Files:**
- Replace: `public/videos/hero-exploration.mp4`
- Modify: `src/components/Hero.jsx`

- [ ] **Step 1: Replace the asset**

Copy:

```text
D:/wechat缓存/xwechat_files/wxid_hy75dlolvw9a22_5381/msg/video/2026-06/eae1a35bb0da823ae7c79cc273dc0819.mp4
```

to:

```text
public/videos/hero-exploration.mp4
```

- [ ] **Step 2: Change the playback segment**

Set metadata start to 28 seconds and reset playback when `currentTime >= 45`.

- [ ] **Step 3: Split the copy band**

Wrap the name, status, and headline in `.hero-copy-primary`. Wrap availability, role, and location in `.hero-copy-meta`. Keep both inside `.hero-copy-band`.

- [ ] **Step 4: Run tests**

Run `pnpm test -- --run`.

Expected: all tests pass.

### Task 3: Style the cinematic crop and horizontal band

**Files:**
- Modify: `src/styles.css`

- [ ] **Step 1: Tune the video crop**

Keep `object-fit: cover`, use `object-position: 50% 42%`, avoid transform scaling, and retain restrained saturation, contrast, and brightness filters.

- [ ] **Step 2: Create the bottom information band**

Make `.hero-copy-band` span the available container width with a two-column grid. Use approximately `1.55fr .65fr`, align both groups to the bottom, and connect them through a shared top border.

- [ ] **Step 3: Add subtle cinematic texture**

Use existing pseudo-elements or scrim gradients for slight vignette and grain without adding new text or opaque panels.

- [ ] **Step 4: Add responsive stacking**

At 1000px reduce the column gap. At 620px switch the band to one column and left-align the metadata under the title.

- [ ] **Step 5: Run tests**

Run `pnpm test -- --run`.

Expected: all tests pass.

### Task 4: Build and browser verification

**Files:**
- Verify: `src/components/Hero.jsx`
- Verify: `src/styles.css`
- Verify: `dist/`

- [ ] **Step 1: Run `pnpm build`**

Expected: Vite exits with code 0.

- [ ] **Step 2: Inspect the homepage**

Verify muted playback, reset from 45 to 28 seconds, visible astronaut/planet composition, one coherent bottom band, readable text, working scrolling, no horizontal overflow, and empty browser warning/error logs.

- [ ] **Step 3: Record completion**

Git integration is unavailable in the workspace. Preserve the verified files and report exact results.
