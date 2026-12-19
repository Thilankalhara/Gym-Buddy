# Security Review

## Scope

Static review of imported custom-exercise data and the HTML rendering paths in
both app copies:

- `planner.js` for `6-month-progressive-overload-plan.html`
- `index-app.js` for `index.html`

The app stores workout data in browser local storage and supports importing
exercise data. No server-side API or authentication flow is in scope.

## Findings

| # | Severity | Location | Finding | Status |
|---|----------|----------|---------|--------|
| 1 | Medium | `planner.js`, `index-app.js` (`renderSplit`) | Imported rep prescriptions were interpolated into HTML without escaping, allowing stored HTML injection when a workout split was rendered. | Fixed: reps are HTML-escaped before interpolation. |

## Additional hardening

- Persisted exercise IDs are restricted to ASCII letters, digits, underscores,
  and hyphens before they are used in a `data-remove-custom` attribute.
- Workout-history values are escaped before rendering, and malformed
  exercise/set collections are handled safely. These values come from
  same-origin browser storage and are not independently importable through the
  app's supported import flow.

## Verification

- Both app copies apply the same escaping and ID validation.
- `node --check` and focused malicious-input checks passed for both app copies.

## Notes

These fixes protect the identified rendering sinks. Keep escaping data at its
HTML output context when adding new render paths; input normalization alone is
not a replacement for output encoding.
