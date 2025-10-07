# Google Search Clone

A simple Google Search Clone built with React, TypeScript, Vite, Zustand, and React Router.

## Features
- Landing page with Google-style search box and button
- Results page displaying mock search results
- Zustand for search state management
- React Router for navigation
- CSS styled to closely match Google Search (with Google brand colors)

## Folder Structure

```
src/
  components/
    SearchBox.tsx
    SearchResult.tsx
  pages/
    Home.tsx
    Results.tsx
  store/
    searchStore.ts
  App.tsx
  App.css
  main.tsx
  index.css
```

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Run the development server:**
   ```sh
   npm run dev
   ```
3. **Build for production:**
   ```sh
   npm run build
   ```

## Usage
- Enter a search term on the home page and click "Google Search".
- You will be navigated to the results page, which displays mock search results.

## Tech Stack
- React + TypeScript + Vite
- Zustand (state management)
- React Router
- CSS (custom, Google-inspired)

## License
MIT
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
