---
title: Accessibility
---

Viane targets [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). This is an engineering target, not a certification or claim that all pages conform.

Applications built with Viane must assess their own accessibility, including content and integrations. To report an accessibility issue in Viane, use the <a href="https://github.com/Rizzello/viane-design-system/issues" target="_blank" rel="noopener noreferrer">GitHub issue tracker <span aria-hidden="true">↗&#xFE0E;</span><span class="viane-new-tab-label"> (opens in a new tab)</span></a>; issues are public, so do not include sensitive information.

## Links opening a new tab

In this documentation, external links open in a new tab; links to rizzello.dev are treated as part of the same personal site and open in the current tab. When a link opens a new tab, indicate this visually with `↗` and include “opens in a new tab” in its accessible name. Hide the decorative arrow from assistive technology and use `rel="noopener noreferrer"` with `target="_blank"`. Apply this convention to external links and to internal links that open a new tab.

## Automated checks

`pnpm test` verifies defined foreground/background contrast pairs (normal text ≥4.5:1, primary copy ≥7:1, functional borders and focus ≥3:1) and geometry invariants. `pnpm test:browser` uses Playwright and axe-core for representative pages, both themes, keyboard interactions and narrow viewports. Tests are included in continuous integration.

## Component acceptance criteria

- Semantic HTML, logical heading hierarchy, visible focus, skip links, real buttons and links.
- Screen-reader labels and state for controls; status messages for clipboard actions.
- No essential information conveyed solely through color, shape or motion.
- Text remains usable when increased to 200% and under custom text spacing.
- Reflow at 320 CSS px; code and diagram overflow handled locally.
- Reduced-motion preferences disable logo animation; no automatic animation.
- Language identifiers for English and Italian text.
- Meaningful image descriptions; diagram source and equivalent text.
- Forced-colors mode continues to expose boundaries and focus.
- Presentation content must have an accessible reading equivalent; the small decorative mark and progress line must not be required for comprehension.

## Manual release checklist (pending)

- Screen reader review (NVDA/VoiceOver).
- Zoom to 200% and 400%, text spacing, high contrast and forced colors.
- Keyboard and focus order, no hidden focused controls, no traps.
- Desktop and mobile with screen magnification.
- Actual slide projection, contrast with ambient light and readability at distance.
- Accessible reading equivalents, captions and PDF checks for real talks.

Automated results do not replace these manual checks. Decorative patterns are deliberately low-contrast but meaningful labels and controls must meet their applicable thresholds, including when placed over patterned backgrounds.

## Audit tracking

Record an outcome for each release, including date, reviewer, browser, assistive technology and affected components. “Pending” means manual review is still required; an automated pass alone is not a conformance result.

Release readiness review (1 January 2027): the Docker build passed 137 unit checks, and Chromium passed 39 Playwright checks for both the custom-domain root and the GitHub project base path. These include axe scans of 14 documentation routes in both themes, 320 CSS px document reflow, representative keyboard interactions, reduced motion and forced-colors behavior of the brand. The scans ran against selected initial page states; they do not prove complete criterion coverage. NVDA, VoiceOver, full keyboard traversal, zoom, text spacing, target-size exceptions and the accessible reading equivalent for the Slidev showcase remain unverified. No criterion is declared fully passed or not applicable on the basis of these checks alone.

Follow-up (1 January 2027): the standalone showcase received an automated axe scan in both themes, and its options menu was checked for keyboard activation, Escape and focus return. A text reading version of the sample deck is now provided on the Slidev theme page; its usability with assistive technology still requires manual review. A browser check also measured page width under increased text spacing on six documentation pages at 320 CSS px; it does not establish that text is unclipped or readable in every state. Complete runs passed 43 browser checks under both the root path and the GitHub project base path.

| Area and relevant WCAG 2.2 criteria                                 | Evidence and procedure                                                                                                                          | Status                                                  |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Keyboard, focus and skip links (2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11) | Navigate every page and state with Tab, Shift+Tab, Enter, Space and Escape. Check focus visibility and obstruction at mobile and desktop sizes. | Pending manual review                                   |
| Screen reader and structure (1.3.1, 2.4.6, 4.1.2, 4.1.3)            | Check landmarks, headings, names, state changes and status announcements with NVDA/Firefox and VoiceOver/Safari.                                | Pending manual review                                   |
| Contrast and use of color (1.4.1, 1.4.3, 1.4.11)                    | Run contrast checks in both themes and manually inspect states, focus and forced colors.                                                        | Automated checks available; manual review pending       |
| Zoom, reflow and spacing (1.4.4, 1.4.10, 1.4.12)                    | Check 200% and 400% zoom, 320 CSS px, and custom text spacing; inspect local overflow.                                                          | Automated reflow check available; manual review pending |
| Motion and content alternatives (1.1.1, 2.2.2; 2.3.3 is AAA)        | Review reduced-motion behavior, diagrams, equivalent text and presentation alternatives.                                                        | Automated motion check available; manual review pending |
| Controls and interaction (2.5.3, 2.5.7, 2.5.8, 3.2.3, 3.3.2)        | Check accessible names, target size, consistency and labels in all interactive states.                                                          | Pending manual review                                   |

This matrix is a starting point for tracking the audit, not a complete list of all applicable success criteria. Review every applicable A and AA criterion in the [WCAG 2.2 specification](https://www.w3.org/TR/WCAG22/) before recording a conformance claim.

## Criterion inventory

The table covers the documentation and showcase only. “Partial” means automated checks or code inspection provide limited evidence; it is not a pass. “Not evaluated” includes criteria that might be not applicable but whose applicability has not been established. No criterion is marked passed or not applicable until manual review is recorded. Component consumers and future content need their own assessment. WCAG 2.2 removes 4.1.1.

| WCAG 2.2 criterion                                                                                                                             | Level | Current status                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------- |
| [1.1.1 Non-text Content](https://www.w3.org/TR/WCAG22/#non-text-content)                                                                       | A     | Partial automated evidence; manual review pending |
| [1.2.1 Audio-only and Video-only (Prerecorded)](https://www.w3.org/TR/WCAG22/#audio-only-and-video-only-prerecorded)                           | A     | Not evaluated                                     |
| [1.2.2 Captions (Prerecorded)](https://www.w3.org/TR/WCAG22/#captions-prerecorded)                                                             | A     | Not evaluated                                     |
| [1.2.3 Audio Description or Media Alternative (Prerecorded)](https://www.w3.org/TR/WCAG22/#audio-description-or-media-alternative-prerecorded) | A     | Not evaluated                                     |
| [1.2.4 Captions (Live)](https://www.w3.org/TR/WCAG22/#captions-live)                                                                           | AA    | Not evaluated                                     |
| [1.2.5 Audio Description (Prerecorded)](https://www.w3.org/TR/WCAG22/#audio-description-prerecorded)                                           | AA    | Not evaluated                                     |
| [1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG22/#info-and-relationships)                                                           | A     | Partial automated evidence; manual review pending |
| [1.3.2 Meaningful Sequence](https://www.w3.org/TR/WCAG22/#meaningful-sequence)                                                                 | A     | Not evaluated                                     |
| [1.3.3 Sensory Characteristics](https://www.w3.org/TR/WCAG22/#sensory-characteristics)                                                         | A     | Not evaluated                                     |
| [1.3.4 Orientation](https://www.w3.org/TR/WCAG22/#orientation)                                                                                 | AA    | Not evaluated                                     |
| [1.3.5 Identify Input Purpose](https://www.w3.org/TR/WCAG22/#identify-input-purpose)                                                           | AA    | Not evaluated                                     |
| [1.4.1 Use of Color](https://www.w3.org/TR/WCAG22/#use-of-color)                                                                               | A     | Not evaluated                                     |
| [1.4.2 Audio Control](https://www.w3.org/TR/WCAG22/#audio-control)                                                                             | A     | Not evaluated                                     |
| [1.4.3 Contrast (Minimum)](https://www.w3.org/TR/WCAG22/#contrast-minimum)                                                                     | AA    | Partial automated evidence; manual review pending |
| [1.4.4 Resize Text](https://www.w3.org/TR/WCAG22/#resize-text)                                                                                 | AA    | Not evaluated                                     |
| [1.4.5 Images of Text](https://www.w3.org/TR/WCAG22/#images-of-text)                                                                           | AA    | Not evaluated                                     |
| [1.4.10 Reflow](https://www.w3.org/TR/WCAG22/#reflow)                                                                                          | AA    | Partial automated evidence; manual review pending |
| [1.4.11 Non-text Contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)                                                                    | AA    | Partial automated evidence; manual review pending |
| [1.4.12 Text Spacing](https://www.w3.org/TR/WCAG22/#text-spacing)                                                                              | AA    | Not evaluated                                     |
| [1.4.13 Content on Hover or Focus](https://www.w3.org/TR/WCAG22/#content-on-hover-or-focus)                                                    | AA    | Not evaluated                                     |
| [2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard)                                                                                       | A     | Partial automated evidence; manual review pending |
| [2.1.2 No Keyboard Trap](https://www.w3.org/TR/WCAG22/#no-keyboard-trap)                                                                       | A     | Not evaluated                                     |
| [2.1.4 Character Key Shortcuts](https://www.w3.org/TR/WCAG22/#character-key-shortcuts)                                                         | A     | Not evaluated                                     |
| [2.2.1 Timing Adjustable](https://www.w3.org/TR/WCAG22/#timing-adjustable)                                                                     | A     | Not evaluated                                     |
| [2.2.2 Pause, Stop, Hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide)                                                                       | A     | Not evaluated                                     |
| [2.3.1 Three Flashes or Below Threshold](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold)                                       | A     | Not evaluated                                     |
| [2.4.1 Bypass Blocks](https://www.w3.org/TR/WCAG22/#bypass-blocks)                                                                             | A     | Partial automated evidence; manual review pending |
| [2.4.2 Page Titled](https://www.w3.org/TR/WCAG22/#page-titled)                                                                                 | A     | Partial automated evidence; manual review pending |
| [2.4.3 Focus Order](https://www.w3.org/TR/WCAG22/#focus-order)                                                                                 | A     | Partial automated evidence; manual review pending |
| [2.4.4 Link Purpose (In Context)](https://www.w3.org/TR/WCAG22/#link-purpose-in-context)                                                       | A     | Not evaluated                                     |
| [2.4.5 Multiple Ways](https://www.w3.org/TR/WCAG22/#multiple-ways)                                                                             | AA    | Not evaluated                                     |
| [2.4.6 Headings and Labels](https://www.w3.org/TR/WCAG22/#headings-and-labels)                                                                 | AA    | Partial automated evidence; manual review pending |
| [2.4.7 Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible)                                                                             | AA    | Partial automated evidence; manual review pending |
| [2.4.11 Focus Not Obscured (Minimum)](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)                                                | AA    | Not evaluated                                     |
| [2.5.1 Pointer Gestures](https://www.w3.org/TR/WCAG22/#pointer-gestures)                                                                       | A     | Not evaluated                                     |
| [2.5.2 Pointer Cancellation](https://www.w3.org/TR/WCAG22/#pointer-cancellation)                                                               | A     | Not evaluated                                     |
| [2.5.3 Label in Name](https://www.w3.org/TR/WCAG22/#label-in-name)                                                                             | A     | Partial automated evidence; manual review pending |
| [2.5.4 Motion Actuation](https://www.w3.org/TR/WCAG22/#motion-actuation)                                                                       | A     | Not evaluated                                     |
| [2.5.7 Dragging Movements](https://www.w3.org/TR/WCAG22/#dragging-movements)                                                                   | AA    | Not evaluated                                     |
| [2.5.8 Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum)                                                               | AA    | Not evaluated                                     |
| [3.1.1 Language of Page](https://www.w3.org/TR/WCAG22/#language-of-page)                                                                       | A     | Partial automated evidence; manual review pending |
| [3.1.2 Language of Parts](https://www.w3.org/TR/WCAG22/#language-of-parts)                                                                     | AA    | Not evaluated                                     |
| [3.2.1 On Focus](https://www.w3.org/TR/WCAG22/#on-focus)                                                                                       | A     | Not evaluated                                     |
| [3.2.2 On Input](https://www.w3.org/TR/WCAG22/#on-input)                                                                                       | A     | Not evaluated                                     |
| [3.2.3 Consistent Navigation](https://www.w3.org/TR/WCAG22/#consistent-navigation)                                                             | AA    | Not evaluated                                     |
| [3.2.4 Consistent Identification](https://www.w3.org/TR/WCAG22/#consistent-identification)                                                     | AA    | Not evaluated                                     |
| [3.2.6 Consistent Help](https://www.w3.org/TR/WCAG22/#consistent-help)                                                                         | A     | Not evaluated                                     |
| [3.3.1 Error Identification](https://www.w3.org/TR/WCAG22/#error-identification)                                                               | A     | Not evaluated                                     |
| [3.3.2 Labels or Instructions](https://www.w3.org/TR/WCAG22/#labels-or-instructions)                                                           | A     | Partial automated evidence; manual review pending |
| [3.3.3 Error Suggestion](https://www.w3.org/TR/WCAG22/#error-suggestion)                                                                       | AA    | Not evaluated                                     |
| [3.3.4 Error Prevention (Legal, Financial, Data)](https://www.w3.org/TR/WCAG22/#error-prevention-legal-financial-data)                         | AA    | Not evaluated                                     |
| [3.3.7 Redundant Entry](https://www.w3.org/TR/WCAG22/#redundant-entry)                                                                         | A     | Not evaluated                                     |
| [3.3.8 Accessible Authentication (Minimum)](https://www.w3.org/TR/WCAG22/#accessible-authentication-minimum)                                   | AA    | Not evaluated                                     |
| [4.1.2 Name, Role, Value](https://www.w3.org/TR/WCAG22/#name-role-value)                                                                       | A     | Partial automated evidence; manual review pending |
| [4.1.3 Status Messages](https://www.w3.org/TR/WCAG22/#status-messages)                                                                         | AA    | Partial automated evidence; manual review pending |
