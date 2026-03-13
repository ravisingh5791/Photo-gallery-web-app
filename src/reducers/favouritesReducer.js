export const FAVOURITES_STORAGE_KEY = "photo-gallery-favourites";

export function favouritesReducer(state, action) {
  switch (action.type) {
    case "toggle": {
      const exists = state.includes(action.payload);

      if (exists) {
        return state.filter((id) => id !== action.payload);
      }

      return [...state, action.payload];
    }
    default:
      return state;
  }
}

export function getInitialFavourites() {
  const savedFavourites = localStorage.getItem(FAVOURITES_STORAGE_KEY);

  if (!savedFavourites) {
    return [];
  }

  try {
    const parsed = JSON.parse(savedFavourites);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
