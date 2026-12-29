# Product Explorer Implementation Plan

**Goal**
Build and publish the three-screen React Native Product Explorer described in the technical assignment.

**Architecture**
Keep the starter's stack and bottom tabs. Load the catalog in the Products screen, share favorites through React Context, and pass the selected typed product snapshot to the detail route so both entry points work after catalog refreshes.

**Tech stack**
Expo, React Native, TypeScript, React Navigation, Jest and React Native Testing Library.

**Spec**
Product Explorer Application, the React Native technical assignment attached to the recruiting email.

## Global constraints

Time allowance is 120 minutes. Use the provided template, run on Android or iOS, use the public Fake Store API, and submit a public GitHub repository. No paid services or external credentials are required.

## Review focus

Exercise initial loading, empty catalog, retry after failure, and failed refresh after a successful load. Check image fallback, duplicate prevention and favorite status after navigating from either tab.

## Implementation

- [x] Add tests in `__tests__/product-explorer.test.tsx` for loaded catalog, refresh, retry, empty responses, image fallback, and adding/removing favorites across screens.
- [x] Implement `fetchProducts(signal: AbortSignal): Promise<Product[]>` in `src/api/products.ts` using GET `https://fakestoreapi.com/products`. Reject unsuccessful responses and validate product fields.
- [x] Implement `FavoritesProvider` and `useFavorites()` in `src/contexts/FavoritesContext.tsx` with ID-keyed membership and in-memory product snapshots.
- [x] Implement `ProductsScreen`, `ProductDetailScreen` and `FavoritesScreen`, plus shared product images, rows and status views. Wire the screens through typed navigation.
- [x] Document prerequisites, install, run, tests, libraries, assumptions and limitations in `README.md`.
- [x] Run `npm run typecheck`, `npm test`, and `git diff --check`. Check a native runtime if accessible, then commit, push and verify the public repository.

## Agentic Development Workflow

1. Read the brief, inspect the template, and turn each requirement into a checkable outcome. Adapt the mobile engineering rules in `AGENTS.md`.
2. Use the coding assistant for implementation, test scenarios and debugging. Review generated changes against the API contract, route types and expected favorite behavior.
3. Verify with mocked behavior tests, type checking and a native runtime when available. Review the diff for scope and secrets before publishing.
4. Record actual checks and limitations. Before submission, review the data flow, refresh error handling, navigation and favorites lifetime so you can explain the implementation in the interview.
5. Keep actual timing separate from Git history. Record any setup or planning separately when sharing the work timeline.

## MVVM, appearance and localization

- Extract catalog request state, refresh and retry into `useProductsViewModel`. Give the details and favorites screens view models for membership and actions.
- Keep navigation in the views and typed API and favorites state in the model layer.
- Publish light and dark palettes through the navigation theme and native appearance. Verify that text, buttons, images and navigation stay usable under both.
- Read the preferred language through Expo Localization. Keep matching English and Thai interface catalogs, format USD prices by locale, and preserve API product content.
- Run Jest and TypeScript, then smoke test both native platforms and check a Thai locale and dark appearance.

- Use Lucide for icons and bundle Noto Sans Thai under its OFL license.
- Add localized bottom sheets for category and sorting. Apply choices locally to the fetched catalog.
- Use TanStack Query for request and cache state and Zod for payload validation. Cover malformed responses and catalog options in Jest.
