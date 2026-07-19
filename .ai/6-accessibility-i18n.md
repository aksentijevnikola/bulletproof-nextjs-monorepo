# Accessibility and Localization

## Accessibility

Use semantic HTML and native controls before ARIA. Keep one logical heading hierarchy and use landmarks,
lists, buttons for actions, and links for navigation. Preserve the root skip link and a focusable main
target.

- Support complete keyboard operation in a logical focus order.
- Keep a visible `:focus-visible` indicator.
- Give controls accessible names and images meaningful alt text or empty alt text when decorative.
- Connect form labels, descriptions, instructions, and errors programmatically.
- Set `aria-invalid` only for invalid fields.
- Focus the first invalid field, or a linked focusable summary when multiple errors need explanation.
- Use `role="status"` or polite live regions for non-urgent progress and results.
- Use `role="alert"` for failures requiring immediate announcement.
- Avoid repeatedly announcing unchanged content.

Use Radix-backed primitives for menus, selects, and sheets. Preserve expected arrow-key and Escape
behavior, modal focus containment, intentional initial focus, and trigger-focus restoration.

Pair color with text, iconography, or structure. Meet WCAG AA contrast for text, controls, state, and focus
indicators. Respect `prefers-reduced-motion`; the active primitives and skeleton include reduced-motion
utilities. Keep touch targets practical and verify reflow at 320 CSS pixels, text at 200%, and page zoom at
400%.

Use React Testing Library and `user-event` for semantics and keyboard behavior. Use Playwright and the
installed axe integration for composed browser flows. Current automated axe coverage scans only the home
page; run focused manual keyboard, focus, zoom, and screen-reader checks for changed interactions.

## Localization

NOT PRESENT

No localization dependency, locale routing, translation files, namespaces, keys, locale negotiation,
localized validation, or formatting convention exists.

Do not invent an i18n architecture. Resolve the localization decision in `.ai/README.md` before adding
one.

When localization exists, use translation keys rather than embedding translated copies in components,
format dates, numbers, and currency with the selected locale, and design for text expansion and bidirectional
content as required. Until then, use clear English copy and do not claim locale-aware output.
