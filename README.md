# Product Explorer

An Expo and TypeScript app for browsing the Fake Store catalog, viewing product details and saving favorites. The Products and Favorites tabs both open the same detail screen.

## Prerequisites

- Node.js 22 or later and npm
- Android Studio with an Android emulator, or macOS with Xcode and an iOS simulator
- A compatible Expo Go installation or an Expo development build for the starter's Expo SDK 57
- Internet access to load the catalog and product images

## Install and run

```sh
npm ci
npm start
```

Press `a` to open Android or `i` to open iOS. You can also use `npm run android` or `npm run ios`. For Expo Go on a physical device, scan the displayed QR code while connected to the same network.

## Verify

```sh
npm run typecheck
npm test
```

The tests use Jest and React Native Testing Library with mocked network responses. They cover initial product loading and selection, an API failure and retry, an empty catalog, refresh recovery, favorite state shared across screens, and image fallback.

## Implementation

- **Expo and React Native** provide the runtime and native UI. The catalog uses `FlatList` and pull-to-refresh.
- **React Navigation** uses a bottom-tab navigator inside a typed native stack. The detail route carries the selected product snapshot, so it can open from either tab.
- **React Context** stores favorites by product ID above the navigator. This gives every screen the same favorite status and prevents duplicate entries.
- **Fetch** loads `https://fakestoreapi.com/products`. A failed refresh keeps the last successful catalog visible and offers a retry. Images display a text placeholder if they cannot load.

## Assumptions and limitations

- The app displays prices in USD because the API supplies numeric prices without a currency field.
- Favorites are stored for the current app session and reset when the app is restarted. A saved favorite keeps the product snapshot captured when it was added.
- The catalog and images depend on the public service. A connection is required for a fresh catalog. No account or credentials are required.

See the [implementation plan and Agentic Development Workflow](docs/superpowers/plans/2026-12-29-product-explorer.md).
