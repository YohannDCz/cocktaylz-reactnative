# Cocktailz Expo App

## How to start the project

1. Download this repo
(2. Install npm then expo go on your machine, running ```npm install -g @expo/cli)
3. Open the project in Vs Code / Cursor.
4. Run ``npm i``` to install dependencies of the project
5. Run ```npm start```
(5. Install the official Expo Go app on the store)
6. Scan the QR code displayed in the terminal 


## Description

Here a brand new app displaying cocktails of your choice, refreshable and savable.

I was wandering first if I could make it with the cocktails API. Because the API does provide only one entry and to get 10 random cockails, we have to pay straight up to 12e.
So I looked to the othe API BUT:
- the fruit API does not provide images
- the rest countries API does not provide datas at all
So I went for the cocktails API, after all.

In 4 hours the main deliverable was ready for shipping.
Knowing:
- Using the default expo starter pack as native codebase
- Built and the tab screens to React Redux / Context API
- Built the details page and conneting it to others

The next 2 hours was used to build the following:
- Filters on the homepage
- Search that comply with all the content of the cards
- Documentation (AI)
- The dark mode and the test will be planned for another active session.

I explain the choice of the Context API by the fact that it still avoid prop drilling and ismore appropriate to operate on a thiner amount of layers, optimising the overall in maintainability.

## Project Structure

```
cocktaylz-reactnative/
│
├── app/                     # Expo Router screens
│   ├── (tabs)/             # Tab-based screens
│   │   ├── index.tsx       # Home screen
│   │   ├── saved.tsx       # Saved cocktails
│   │   └── _layout.tsx     # Tab configuration
│   ├── cocktail.tsx        # Cocktail detail screen
│   ├── modal.tsx           # Filter modal
│   └── _layout.tsx         # Root layout
│
├── components/             # Reusable UI components
│   ├── card.tsx           # Cocktail card
│   ├── themed-text.tsx    # Text with theming
│   ├── themed-tags.tsx    # Interactive tags
│   └── ...
│
├── store/                 # Redux store
│   ├── index.ts          # Store configuration
│   ├── hooks.ts          # Typed hooks
│   └── slices/           # Feature slices
│
├── types/                # TypeScript definitions
│   └── cocktails.ts     # Data interfaces
│
├── hooks/                # Custom hooks
│   └── use-theme-color.ts
│
├── constants/            # App constants
│   └── Colors.ts
│
└── assets/              # Static assets
    ├── fonts/
    └── images/

The tabs are implemented using a StackScreen with the prop name set to the folder "(tabs)", hence communicating with the Layout of this folder that contains the <Tabs> component, allowing the proper display of the tabs. Each <Tabs.Screen> has options to drive how the screens of the tab will render.
