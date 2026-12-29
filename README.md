# Product Explorer

An Expo and TypeScript app for browsing the Fake Store catalog, viewing product details and saving favorites. Tap a product photo on its detail screen to view it full-screen and zoom with a pinch or double-tap. The Products and Favorites tabs both open the same detail screen. The Products screen offers category filtering and sorting by price or name through bottom sheets.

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

## User guide

Both videos show how to open a product photo full-screen, save the item, and find it in Favorites.

- [iOS walkthrough in English (MP4)](docs/app-walkthrough-ios.mp4)
- [Android walkthrough in Thai (MP4)](docs/app-walkthrough.mp4)

1. Open **Products** (สินค้า) and tap a product to see its photo, price, and description.
2. Tap the photo to open it full-screen. Pinch or double-tap to zoom, then tap **Close image** (ปิดรูป) to return to the details.
3. Tap **Add to favorites** (เพิ่มในรายการโปรด). Use the back arrow, then open **Favorites** (รายการโปรด) to find the saved item. Tap the remove button next to the item to take it off the list.
4. In **Products**, use **Filter** (กรอง) to choose a category and **Sort** (เรียงลำดับ) to order by price or name. Choose **All categories** (ทุกหมวดหมู่) to clear the category filter.
5. Pull down on the product list to refresh. If a request fails, tap **Retry** (ลองอีกครั้ง).

## Appearance and language

The app follows the device’s light or dark appearance. On supported iOS 26+ devices, the bottom tab bar uses native Liquid Glass. The solid tab bar is used on other platforms and when Reduce Transparency is enabled. The device’s preferred language selects Thai or English, with English used for other languages. Prices stay in USD with locale-aware formatting. Product titles and descriptions are displayed as supplied by the API.

## Verify

```sh
npm run typecheck
npm run test:coverage
```

The tests use Jest and React Native Testing Library with mocked network responses. They cover initial product loading and selection, an API failure and retry, an empty catalog, refresh recovery, favorite state shared across screens, image fallback, Thai copy, category and price sorting, and invalid API data.

## Implementation

- **Expo and React Native** are inherited from the supplied starter. The assignment requires React Native and supports either mobile platform. The catalog uses `FlatList` and pull-to-refresh.
- **MVVM** keeps views in `src/screens`, view models in `src/viewModels`, and the product contract, API and favorites model in `src/types`, `src/api` and `src/contexts`. View models expose screen state and actions.
- **React Navigation** uses a bottom-tab navigator inside a typed native stack. The detail route carries the selected product snapshot, so it can open from either tab.
- **React Context** stores favorites by product ID above the navigator. This gives every screen the same favorite status and prevents duplicate entries.
- **Expo Localization** reads the preferred locale. The interface uses typed English and Thai catalogs. Expo System UI supports automatic appearance in Android builds.
- **Lucide** provides the navigation and catalog icons. **Noto Sans Thai** is bundled in Regular, Semibold and Bold under the [SIL Open Font License 1.1](licenses/Noto-Sans-Thai-OFL.txt).
- **TanStack Query** manages catalog requests, cancellation, caching and refetches. **Zod** validates the product payload before it enters the cache. The request loads `https://fakestoreapi.com/products`. A failed refresh keeps the last successful catalog visible and offers a retry. Images display a text placeholder if they cannot load.

## Assumptions and limitations

- The app displays prices in USD because the API supplies numeric prices without a currency field.
- Favorites are stored for the current app session and reset when the app is restarted. A saved favorite keeps the product snapshot captured when it was added.
- The catalog and images depend on the public service. A connection is required for a fresh catalog. No account or credentials are required.

See the [implementation plan and Agentic Development Workflow](docs/superpowers/plans/2026-12-29-product-explorer.md).
