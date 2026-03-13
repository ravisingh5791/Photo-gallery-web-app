# Photo Gallery Web App

A responsive photo gallery built with React, Vite, and Tailwind CSS. The app loads photos from the Picsum API, supports live author search, and lets users save favourites that persist across refreshes.

## Author

Ravi Singh

## Current Features

- Fetches photos from the Picsum API on initial load
- Combines multiple API pages and removes duplicate photo entries
- Prioritizes unique authors when building the 30-photo gallery
- Shows clear loading, error, and empty-search states
- Displays photos in a responsive card grid
- Filters photos by author name in real time
- Lets users add and remove favourites
- Persists favourites in `localStorage`
- Uses a custom data-fetching hook and a reducer for favourites state

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4

## Project Structure

```text
src/
  components/
    Gallery.jsx
    PhotoCard.jsx
    SearchBar.jsx
  hooks/
    useFetchPhotos.js
  reducers/
    favouritesReducer.js
  App.jsx
  index.css
  main.jsx
```

## How It Works

- The app requests photo data from `https://picsum.photos/v2/list?limit=30`
- It checks the first 3 API pages, merges the results, and removes duplicates by photo ID
- It first selects photos from different authors, then fills any remaining slots until 30 photos are shown
- Search runs on the already-fetched dataset, so typing does not trigger extra API requests

## Getting Started

1. Install dependencies:

```bash
npm.cmd install
```

2. Start the development server:

```bash
npm.cmd run dev
```

3. Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Available Scripts

Run the development server:

```bash
npm.cmd run dev
```

Create a production build:

```bash
npm.cmd run build
```

Preview the production build locally:

```bash
npm.cmd run preview
```

## State Management

- `useFetchPhotos` handles loading, successful responses, and fetch errors
- `useReducer` manages favourite photo IDs
- `useEffect` syncs favourites to `localStorage`
- `useCallback` is used for event handlers
- `useMemo` is used for the filtered photo list

## Notes

- Built with functional components and React hooks only
- No UI component library is used
- Favourites are stored under the key `photo-gallery-favourites`

