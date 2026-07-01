# Cinematic Visual System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Extend the homepage's cinematic semiconductor visual language across every portfolio section without changing the current content structure.

**Architecture:** Keep the existing React components and content data intact. Implement the redesign through shared CSS tokens, section-level decorative layers, and focused class additions; no new runtime dependency or additional generated image is required.

**Tech Stack:** React, Vite, Vitest, CSS

---

### Task 1: Lock the visual-system contract

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/components/About.jsx`
- Modify: `src/components/Projects.jsx`
- Modify: `src/components/Strengths.jsx`
- Modify: `src/components/Contact.jsx`

- [ ] Add a failing test asserting the five cinematic section hooks: `cinematic-about`, `cinematic-education`, `cinematic-projects`, `cinematic-strengths`, and `cinematic-contact`.
- [ ] Run `pnpm test -- --run`; expect failure because the hooks do not exist.
- [ ] Add the five focused class names without changing content or section IDs.
- [ ] Run `pnpm test -- --run`; expect all tests to pass.

### Task 2: Apply the cinematic design system

**Files:**
- Modify: `src/styles.css`

- [ ] Add shared material, horizon, grid, and glow tokens.
- [ ] Style About with a cinematic image frame, warm rim light, glass profile facts, and crystal edge decoration.
- [ ] Style Education with subdued wafer strata, coordinate grid, and differentiated timeline accents.
- [ ] Restyle the four project visuals with material-world gradients, scan lines, landscape silhouettes, and preserved metric readability.
- [ ] Restyle Strengths with crystal facets, luminous numbering, uniform baselines, and restrained hover light.
- [ ] Restyle Contact with the homepage image at low brightness, a horizon glow, and a large signal ring.
- [ ] Add tablet and mobile reductions for decoration complexity.

### Task 3: Verify the complete page

**Files:**
- Modify only defects discovered during verification.

- [ ] Run `pnpm test -- --run`; expect zero failures.
- [ ] Run `pnpm build`; expect Vite to exit successfully.
- [ ] Review the page at 1440×900: verify visual consistency, text contrast, card metrics, images, and no horizontal overflow.
- [ ] Review at mobile width: verify single-column readability and reduced decorative density.
- [ ] Check browser console; expect no errors.

