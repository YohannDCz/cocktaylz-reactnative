# Cocktaylz

A small Expo / React Native app that shows random cocktails from [TheCocktailDB](https://www.thecocktaildb.com/), lets you search and filter them, open a detail page, and keep favorites. It runs on iOS, Android and the web (the web build is deployed on Vercel).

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
