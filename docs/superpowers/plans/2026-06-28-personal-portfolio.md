# Personal Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished, dark React + Vite portfolio that presents Wang Xiaocong's education, projects, strengths, and contact details for campus recruiting.

**Architecture:** A static single-page React app with resume content stored in a dedicated data module and focused section components. CSS owns layout, responsive behavior, and reduced-motion support; a small canvas component owns the ambient Hero animation.

**Tech Stack:** React 19, Vite, Vitest, Testing Library, CSS, Canvas API

---

## File Structure

- `package.json`: scripts and dependencies.
- `index.html`: Vite entry document and metadata.
- `src/main.jsx`: React bootstrap.
- `src/App.jsx`: page composition only.
- `src/content/portfolio.js`: all resume-derived content.
- `src/components/Navigation.jsx`: navigation and mobile menu.
- `src/components/AmbientCanvas.jsx`: decorative Hero animation.
- `src/components/Hero.jsx`: full-screen introduction.
- `src/components/About.jsx`: portrait, profile, contact, and timeline.
- `src/components/Projects.jsx`: four featured project cards.
- `src/components/Strengths.jsx`: capability cards.
- `src/components/Contact.jsx`: full-screen closing CTA.
- `src/styles.css`: visual system, layout, animations, responsive rules.
- `src/App.test.jsx`: content and link behavior tests.
- `public/images/profile-formal.jpg`: formal portrait.
- `public/images/profile-life.jpg`: lifestyle portrait.
- `public/resume/wang-xiaocong-resume.pdf`: downloadable resume.

### Task 1: Scaffold and establish tested page contract

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/App.test.jsx`

- [ ] **Step 1: Create package metadata**

Define scripts `dev`, `build`, `test`, and `preview`; add React and React DOM dependencies plus Vite, Vitest, jsdom, and Testing Library development dependencies.

- [ ] **Step 2: Install dependencies**

Run: `pnpm install`

Expected: dependency installation completes with exit code 0.

- [ ] **Step 3: Write the failing page-contract test**

Create tests that render `App` and assert:

```jsx
expect(screen.getByRole('heading', { name: '把复杂技术，变成清晰价值。' })).toBeInTheDocument()
expect(screen.getAllByTestId('project-card')).toHaveLength(4)
expect(screen.getByRole('link', { name: '发送邮件' })).toHaveAttribute('href', 'mailto:xc_wang0623@163.com')
expect(screen.getByRole('link', { name: '下载简历' })).toHaveAttribute('href', '/resume/wang-xiaocong-resume.pdf')
```

- [ ] **Step 4: Run the test and verify RED**

Run: `pnpm test -- --run`

Expected: FAIL because `src/App.jsx` does not exist.

### Task 2: Implement content model and semantic sections

**Files:**
- Create: `src/content/portfolio.js`
- Create: `src/App.jsx`
- Create: `src/components/Navigation.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/About.jsx`
- Create: `src/components/Projects.jsx`
- Create: `src/components/Strengths.jsx`
- Create: `src/components/Contact.jsx`

- [ ] **Step 1: Define resume content**

Export `profile`, `experiences`, `projects`, and `strengths`. Include the four projects and metrics `120%`, `30×`, `98%+`, and `300%+`, plus phone `15653240680` and email `xc_wang0623@163.com`.

- [ ] **Step 2: Implement semantic components**

Use section IDs `about`, `experience`, `projects`, `strengths`, and `contact`. Give each project root `data-testid="project-card"`. Use real `mailto:`, `tel:`, and resume download links.

- [ ] **Step 3: Compose the app**

`App` renders:

```jsx
<Navigation />
<main>
  <Hero />
  <About />
  <Projects />
  <Strengths />
  <Contact />
</main>
```

- [ ] **Step 4: Run the test and verify GREEN**

Run: `pnpm test -- --run`

Expected: all page-contract tests pass.

### Task 3: Add visual system, animation, and assets

**Files:**
- Create: `src/components/AmbientCanvas.jsx`
- Create: `src/styles.css`
- Modify: `src/components/Hero.jsx`
- Copy: `public/images/profile-formal.jpg`
- Copy: `public/images/profile-life.jpg`
- Copy: `public/resume/wang-xiaocong-resume.pdf`

- [ ] **Step 1: Write a failing reduced-motion test**

Add a test that mocks `matchMedia('(prefers-reduced-motion: reduce)')`, renders `AmbientCanvas`, and expects no canvas animation frame to be requested.

- [ ] **Step 2: Run the test and verify RED**

Run: `pnpm test -- --run`

Expected: FAIL because `AmbientCanvas` does not exist.

- [ ] **Step 3: Implement the ambient canvas**

Render an `aria-hidden` canvas, size it to its container, draw slow green particles and connecting lines, pause when the document is hidden, and skip animation when reduced motion is requested.

- [ ] **Step 4: Build the visual system**

Implement:

- near-black and ink-green color tokens;
- a `max-width: 1700px` page container;
- full-height Hero and Contact sections;
- low-radius bordered project cards;
- responsive two-column About and project layouts;
- scroll reveal using CSS with a no-animation reduced-motion fallback;
- visible keyboard focus states;
- no horizontal overflow.

- [ ] **Step 5: Copy local assets**

Copy the two user-provided JPG files and the source resume PDF into the exact public paths listed above without altering the originals.

- [ ] **Step 6: Run tests and verify GREEN**

Run: `pnpm test -- --run`

Expected: all tests pass, including reduced-motion behavior.

### Task 4: Production and browser verification

**Files:**
- Modify as required by verified defects only.

- [ ] **Step 1: Run production build**

Run: `pnpm build`

Expected: Vite exits with code 0 and creates `dist`.

- [ ] **Step 2: Start the preview**

Run the Vite development server on a localhost port and keep it available for browser review.

- [ ] **Step 3: Verify in the browser**

At desktop width, verify:

- Hero fills the first viewport.
- Both portraits load and crop correctly.
- All four project cards and metrics are visible.
- Navigation anchors move to the correct sections.
- Email, phone, and resume links have correct destinations.
- No horizontal overflow or console errors occur.

- [ ] **Step 4: Verify responsive layout**

At tablet and mobile widths, verify the navigation remains usable, content becomes one column, headings do not clip, and all interactive elements remain reachable.

- [ ] **Step 5: Re-run full verification**

Run: `pnpm test -- --run`

Run: `pnpm build`

Expected: both commands exit with code 0 and tests report zero failures.

