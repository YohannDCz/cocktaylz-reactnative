# Cocktaylz

A small Expo / React Native app that shows random cocktails from [TheCocktailDB](https://www.thecocktaildb.com/), lets you search and filter them, open a detail page, and keep favorites. It runs on iOS, Android and the web (the web build is deployed on Vercel).

## Design

The iPhone app: home, cocktail details and filters.

### Mobile

<p align="center">
  <img src="docs/screenshots/mobile-1.jpg" alt="Cocktaylz, mobile: Home" width="19%">
  <img src="docs/screenshots/mobile-2.jpg" alt="Cocktaylz, mobile: Cocktail details" width="19%">
  <img src="docs/screenshots/mobile-3.jpg" alt="Cocktaylz, mobile: Filters" width="19%">
</p>

## Getting started

```bash
npm install
npm start        # then press i / a / w, or scan the QR code with Expo Go
```

| Script | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm run web` | Start the dev server and open the web version |
| `npm test` | Run the Jest test suite |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run lint` | Lint with the Expo ESLint config |
| `npm run build` | Export the static web build to `dist/` (used by Vercel) |

## Features

- Pull to refresh a batch of five random cocktails
- Search across the name, instructions, category, tags, ingredients and glass
- Filter by category, tag, ingredient, glass or alcohol from the filter screen
- Cocktail detail page with ingredients and measures
- Save cocktails to favorites (kept for the session)
- Light and dark mode

## Project structure

```
app/                      Expo Router screens
  (tabs)/index.tsx        Home: search, filters, list of cocktails
  (tabs)/saved.tsx        Saved cocktails
  cocktail.tsx            Detail screen (/cocktail?id=…)
  modal.tsx               Filter screen
  _layout.tsx             Providers and stack navigator
components/               UI components (card, tags, saved button, themed text…)
contexts/                 CocktailsProvider: the cocktails loaded on the home screen
lib/cocktails.ts          API call, data mapping, search and filter logic
store/                    Redux Toolkit store: favorites and selected filters
types/cocktail.ts         API and app types
__tests__/                Jest tests (logic, store, components, full app flows)
test-utils/               Test fixtures and render helpers
```

## Design notes

- **Why random cocktails?** The free tier of TheCocktailDB only returns one random drink per request, so the app fires five requests in parallel, skips the ones that fail and removes duplicates.
- **Redux vs. Context.** Favorites and selected filters live in Redux because several screens read and change them. The current list of cocktails is in a small React context since only the home, filter and detail screens need it.
- **Detail route.** The detail screen reads the cocktail id from the URL and looks it up in the loaded list or in favorites, so it also works after a reload on the web.
- All data logic is in `lib/cocktails.ts`, which keeps screens thin and makes the logic easy to unit test.

## Tests

Tests use `jest-expo` and React Native Testing Library. `__tests__/app.test.tsx` renders the real routes with `expo-router/testing-library` and a mocked `fetch`, covering loading, search, filters, the detail screen and the error state.

## Changelog

### 2026-12-15: cleanup, bug fixes and tests

**Bug fixes**
- The detail screen showed the instructions twice; the duplicate `description` field is gone.
- The detail screen went blank after a reload on the web. It now uses `/cocktail?id=…` and finds the cocktail in the loaded list or in favorites, with a "Cocktail not found" message otherwise.
- The tab bar imported the iOS-only icon component directly, and the Saved icon had no Android/web mapping.
- The five random API calls could return the same drink twice, which duplicated FlatList keys. Results are now de-duplicated, and so are the values in the filter screen.
- The alcohol filter showed `true` / `false`; it now shows Alcoholic / Non-alcoholic.
- `app/index.ts` (a copy of the store) was picked up as a route by Expo Router, and the stack declared a `cocktail/cocktail` screen that didn't exist.
- Cards, the search field and the filter button had hard-coded colours, so dark mode was unreadable.
- One failed API call emptied the whole list. Failed calls are now skipped, with an error message if all of them fail.

**Refactor and cleanup**
- API, mapping, search and filter logic moved into `lib/cocktails.ts`.
- The cocktails context moved out of `app/_layout.tsx` into `contexts/cocktails-context.tsx`; the unused tags context was removed.
- Redux slices simplified to toggle actions, with typed selectors and a `makeStore()` factory.
- Added loading, empty and error states, a filter counter, a "Clear filters" link, `PaperProvider`, accessibility labels and memoised list items.
- Removed Expo starter leftovers (reset script, React logos, external link component, unused fruit types), the `expo-web-browser` dependency, debug logs, misspelled file names and the outdated `docs/` folder.

**Tests and CI**
- 34 Jest tests covering data mapping, fetching, search and filters, both Redux slices, components, and full app flows.
- A GitHub Actions workflow runs the type check, lint, tests and web build on every push and pull request.
