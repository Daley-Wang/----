# Hero Title Timing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Slow the hero title and recruiting metadata entrance while preserving the existing composition.

**Architecture:** Adjust only the GSAP hero timeline positions and durations in the existing motion hook. Validate with the current test suite and production build.

**Tech Stack:** React, GSAP, Vitest, Vite

---

### Task 1: Adjust hero timeline

**Files:**
- Modify: `src/motion/usePortfolioMotion.js`
- Test: `src/App.test.jsx`

- [ ] Change the hero panel tween to `duration: 2` at timeline position `0.65`.
- [ ] Change the metadata tween to `duration: 1.25` at timeline position `1.55`.
- [ ] Run `npm.cmd test -- --run` and expect all tests to pass.
- [ ] Run `npm.cmd run build` and expect a successful Vite build.
