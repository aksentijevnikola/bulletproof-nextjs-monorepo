---
name: accessibility-review
description: "Review UI components, forms, navigation, dialogs, menus, and interactive controls for accessibility issues."
---

# Accessibility Review Skill

Use this skill when reviewing UI components, forms, navigation, dialogs, menus, and interactive controls.

## Checklist

- Semantic HTML
- Keyboard navigation
- Focus visibility
- Labels connected to inputs
- Inputs include useful `type`, `name`, and `autoComplete` values
- Buttons used for actions
- Links used for navigation
- Color is not the only signal
- Error messages are visible and understandable
- Dynamic status, loading, validation, and success messages use appropriate live regions
- Loading states are announced where appropriate
- Page structure uses clear headings
- Images have useful `alt` text or empty `alt=""` when decorative
- Motion respects reduced-motion preferences when animation is added

## Project expectations

- Use existing UI primitives and Tailwind CSS v4 tokens.
- Prefer user-visible behavior tests for accessibility-sensitive interactions.
- Run `bun run check` and relevant tests after accessibility changes.
