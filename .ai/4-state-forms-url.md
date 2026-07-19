# State, Forms, and URL Ownership

## State ownership

- Keep transient interaction state in the nearest component. The login status and mounted/debounced values
  are active examples.
- Use a focused context only for cross-tree state with one clear owner. The app-shell context owns mobile
  sidebar visibility.
- Keep remote server state in TanStack Query; do not copy it into context or another global client store
  without a specific lifecycle requirement.
- Keep form values and validation state in React Hook Form.
- Put shareable navigation, filtering, sorting, and pagination state in URL search parameters when such a
  feature is introduced.

Do not mirror props, query data, form values, or URL values into local state. Derive during render or move
ownership to the source that controls the lifecycle.

## Current capability

- CONFIRMED: component `useState` for short-lived UI and form-result state.
- CONFIRMED: one scoped app-shell context.
- CONFIRMED: TanStack Query for the users remote-data example.
- NOT PRESENT: Redux, Zustand, Jotai, Recoil, or another global client-state library.
- NOT PRESENT: implemented URL or search-parameter state.
- NOT PRESENT: browser persistence through local storage, session storage, IndexedDB, or cookies.
- NOT PRESENT: database-backed application persistence.

Do not introduce a global store or persistence layer without an explicit lifecycle, ownership, hydration,
security, and invalidation requirement.

## Forms and validation

The login example uses React Hook Form, `zodResolver`, and a feature-owned Zod schema. Keep a single
schema as the form contract when client and server rules match, but validate again at every server trust
boundary. Client validation does not provide authorization.

- Define explicit default values.
- Prefer registered uncontrolled inputs unless a primitive requires controlled state.
- Use semantic forms and native submit behavior.
- Give every control a stable name, visible label, correct type, and useful autocomplete value.
- Connect errors and descriptions to controls. Follow `6-accessibility-i18n.md` for announcements and
  focus behavior.
- Prevent duplicate submission and expose pending, failure, and success states.
- Keep server failures separate from field validation unless the server identifies a specific field.

No production form submission, session persistence, or server-side login validation is implemented.

## URL state

No active route reads or writes search parameters. When a task introduces shareable state, define parsing,
normalization, defaults, invalid-value behavior, and serialization in the owning feature. Use typed Next.js
route APIs and avoid parallel URL and component sources of truth. Do not establish an app-wide encoding
policy until the applicable decision in `.ai/README.md` is resolved.
