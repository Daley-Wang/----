# Hero Title Timing Design

## Goal

Slow the hero copy entrance without changing its layout, wording, or final visual state.

## Motion

- Main hero panel starts at 0.65 seconds and resolves over 2 seconds.
- Recruiting metadata starts at 1.55 seconds and resolves over 1.25 seconds.
- Keep the existing `expo.out` / `power3.out` easing and avoid blur.
- Preserve the final static state with no looping or replay.

## Verification

- Existing motion contract tests remain green.
- Production build succeeds.
