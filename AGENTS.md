# Product Explorer project guidance

Adapted from the Cloudviu mobile engineering conventions for this Expo starter.

- Inspect the current diff and nearby patterns before editing. Keep changes within the assignment.
- Keep route screens in `src/screens/<Name>Screen/index.tsx`, with screen-only styles in a `styles` folder. Create additional folders only when they have a responsibility.
- Put typed navigation in `src/navigations`, shared UI in `src/components`, endpoint calls in `src/api`, and cross-screen state in `src/contexts`. Put screen behavior and state in typed hooks in `src/viewModels`. Keep transient loading and refresh state in the owning view model.
- Use the starter's TypeScript product contract, typed serializable routes, stable FlatList keys, and focused components. Clean up pending requests when a screen unmounts.
- Keep shared colors and spacing in design tokens. Use readable text, safe-area-aware layouts, and accessible touch targets. Keep interface copy and accessibility labels in the English and Thai catalogs. Use the platform color scheme and shared light and dark palettes.
- Verify the public endpoint against the brief where access permits. Handle loading, empty, error, retry, and image fallback. Use controlled error messages in the UI.
- Preserve Expo and npm conventions. Avoid extra dependencies, native configuration changes, credentials, and private project material.
- Before publishing, run `npm run typecheck`, `npm test`, and `git diff --check`. Tests exercise real behavior against mocked API responses. Check a runtime when available and report which checks actually ran.
