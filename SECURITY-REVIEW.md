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
| 2 | Medium | `planner.js`, `index-app.js` (`sanitizeCustom`, `renderCustom`) | Imported exercise IDs were retained and inserted into a `data-remove-custom` attribute without validation, allowing attribute injection. | Fixed: IDs are restricted to ASCII letters, digits, underscores, and hyphens, with a generated fallback. |
| 3 | Low | `planner.js`, `index-app.js` (`renderLogHistory`) | Tampered persisted workout-log values, including set reps and week/weight totals, could be inserted into HTML without encoding. The source is browser-local data, so exploitation requires local storage to be modified first. | Fixed: log values are escaped, and malformed exercise/set collections are handled safely. |

## Verification

- Both app copies apply the same escaping and ID validation.
- `node --check` and focused malicious-input checks passed for both app copies.

## Notes

These fixes protect the identified rendering sinks. Keep escaping data at its
HTML output context when adding new render paths; input normalization alone is
not a replacement for output encoding.
