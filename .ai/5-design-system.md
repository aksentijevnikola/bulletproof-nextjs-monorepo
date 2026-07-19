# Design System

## Ownership

`packages/ui` owns business-agnostic primitives, variants, the `cn` class helper, and shared styles.
`apps/web` owns feature UI, entities, widgets, app-shell composition, generic app feedback, and product
copy. Move a component into `packages/ui` only when it is domain-free and reusable across workspaces.

`packages/ui/src/styles/globals.css` owns semantic OKLCH color tokens, light and dark values, font
families, and radii. `apps/web/src/app/globals.css` imports Tailwind, animation utilities, and the UI
stylesheet, and registers `packages/ui/src` as a Tailwind source.

## Styling

- Use semantic utilities such as `bg-background`, `text-foreground`, `border-border`, and
  `text-destructive`.
- Add or change shared color, typography, or radius tokens in the UI stylesheet and verify both themes.
- Use Tailwind's spacing scale, `gap` between siblings, and container padding at boundaries.
- Use arbitrary values only when the scale and existing semantic tokens cannot express the requirement.
- Use existing component variants before adding one. Define reusable primitive variants with CVA.
- Use current Tailwind shadow utilities for elevation. No semantic elevation token set exists.

`next-themes` applies class-based light, dark, and system themes through the app provider. Do not create
feature-level theme systems. Use Lucide for interface icons; size them consistently, inherit semantic
color, hide decorative icons, and name icon-only controls.

## Primitives and composition

The UI package includes alerts, badges, buttons, cards, dropdown menus, empty states, fields, inputs,
labels, selects, separators, sheets, and skeletons. Radix backs the interactive sheet, menu, select, slot,
and label behavior.

- Use the Sheet primitive for current modal side panels and preserve its focus behavior.
- Use DropdownMenu and Select instead of rebuilding keyboard interaction.
- NOT PRESENT: a repository popover primitive.
- NOT PRESENT: a table or data-grid primitive.
- NOT PRESENT: virtualization infrastructure.

Choose a new primitive only for a current UI requirement. Keep large lists bounded or paginated before
adding rendering optimization; measure before adding memoization or virtualization.

## Responsive and UI states

Build mobile-first. Let content determine height, allow text to wrap, use `min-w-0` in constrained flex
or grid children, and avoid page-level horizontal overflow. Test narrow widths, zoom, long content, and
reduced viewport height.

Use the app's loading, error, and empty feedback components when their semantics fit. Represent disabled,
pending, selected, expanded, empty, failure, and success states visually and programmatically. There is no
authorization-driven permission-state UI; do not imply that hiding a control enforces permission.

## PWA presentation

The app has a manifest, icons, a tracked service worker, and production-only registration. The service
worker only activates immediately and claims clients. It does not cache content or provide offline UI.
`pwa/install` and `pwa/notifications` expose types only. Do not add offline, install-prompt, update, or
notification UI without corresponding product behavior.

Follow `6-accessibility-i18n.md` for semantic, keyboard, focus, motion, contrast, and content-expansion
requirements.
