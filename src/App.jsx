import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { Gallery } from "./components/Gallery";
import { SearchBar } from "./components/SearchBar";
import { useFetchPhotos } from "./hooks/useFetchPhotos";
import {
  favouritesReducer,
  FAVOURITES_STORAGE_KEY,
  getInitialFavourites,
} from "./reducers/favouritesReducer";

function LoadingState() {
  return (
    <div className="flex min-h-[16rem] items-center justify-center rounded-[2rem] border border-amber-950/10 bg-amber-50/85 shadow-[0_24px_70px_rgba(120,74,42,0.12)]">
      <div className="flex items-center gap-3 text-stone-700">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-stone-300 border-t-orange-700" />
        <span className="text-sm font-medium tracking-[0.2em] uppercase">
          Loading Photos
        </span>
      </div>
    </div>
  );
}

function ErrorState({ message }) {
  return (
    <div className="rounded-[2rem] border border-red-900/15 bg-red-100/70 px-6 py-5 text-sm text-red-900 shadow-[0_18px_45px_rgba(120,52,38,0.1)]">
      {message}
    </div>
  );
}

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState("");
  const [favouriteIds, dispatch] = useReducer(
    favouritesReducer,
    [],
    getInitialFavourites,
  );

  useEffect(() => {
    localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favouriteIds));
  }, [favouriteIds]);

  const handleSearchChange = useCallback((event) => {
    setSearchTerm(event.target.value);
  }, []);

  const handleToggleFavourite = useCallback((photoId) => {
    dispatch({ type: "toggle", payload: photoId });
  }, []);

  const filteredPhotos = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return photos;
    }

    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(normalizedSearch),
    );
  }, [photos, searchTerm]);

  return (
    <main className="min-h-screen px-4 py-10 text-stone-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="relative mb-8 overflow-hidden rounded-[2.25rem] border border-amber-950/10 bg-[linear-gradient(135deg,rgba(255,250,240,0.95),rgba(244,226,197,0.9))] p-6 shadow-[0_30px_90px_rgba(124,78,45,0.16)] sm:p-8">
          <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-orange-200/40 blur-2xl" />
          <div className="pointer-events-none absolute bottom-0 left-10 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl" />
          <p className="relative text-xs uppercase tracking-[0.45em] text-orange-800/75">
            Editorial Gallery
          </p>
          <h1 className="relative mt-4 text-3xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Photo Gallery Web App
          </h1>
          <p className="relative mt-4 max-w-2xl text-sm leading-7 text-stone-700 sm:text-base">
            Search photos by author name and save your favourites with
            persistence across refreshes.
          </p>
          <SearchBar value={searchTerm} onChange={handleSearchChange} />
        </header>

        {loading ? <LoadingState /> : null}
        {!loading && error ? <ErrorState message={error} /> : null}
        {!loading && !error ? (
          <Gallery
            photos={filteredPhotos}
            favouriteIds={favouriteIds}
            onToggleFavourite={handleToggleFavourite}
          />
        ) : null}
      </div>
    </main>
  );
}
