---
name: wcag-22-aa
description: Audit and improve accessibility of Viane components, documentation, and slide layouts against WCAG 2.2 A and AA.
---

# Accessibility in Viane

Use the [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/) as the normative source and its [quick reference](https://www.w3.org/WAI/WCAG22/quickref/) to identify applicable criteria, definitions and exceptions. Read `apps/docs/src/content/docs/accessibility.md` and the relevant component before reviewing. Apply the criteria to the actual pages, states and complete user journeys in scope; a component alone cannot establish page conformance.

## Review

- Exercise controls by keyboard, including focus order, visibility, obscured focus, skip links, native activation and any open or error states. Check 2.1.1, 2.1.2, 2.4.3, 2.4.7 and 2.4.11 as applicable.
- Inspect landmarks, headings, language, accessible names, relationships and dynamic status messages. Check real announcements with a named screen reader and browser when available; identify untested combinations rather than inferring results from DOM or axe (1.3.1, 3.1.1, 4.1.2, 4.1.3).
- Check light/dark and interaction states, text and non-text contrast, focus indicators, 200% text resizing, reflow at 320 CSS px, text-spacing overrides and forced colors. Check target size and applicable spacing exceptions (1.4.3, 1.4.4, 1.4.10–1.4.12, 2.5.8).
- For Viane specifically, inspect the brand control with reduced motion, code copy status and keyboard access, diagram equivalent text and source, page-shell navigation, and Slidev reading alternatives. Do not rely on color, movement, or a rendered diagram alone for meaning.
- Run the existing contrast/geometry and Playwright/axe checks when relevant: `pnpm build` then `pnpm test:browser` in the workspace container. Add targeted regression coverage when a defect warrants it. Automated checks cannot assess every criterion or replace manual interaction and assistive-technology review.

For each finding record page or component, state, user impact, applicable criterion, evidence, and remediation. Record the browser, viewport, theme, input method and assistive technology where relevant; mark untested and not applicable separately. Update the audit tracker with actual results only. A conformance claim requires evaluation of all applicable A and AA success criteria and WCAG conformance requirements for the defined scope; do not infer it from a passing test suite or this checklist.
