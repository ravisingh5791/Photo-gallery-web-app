import { PhotoCard } from "./PhotoCard";

export function Gallery({ photos, favouriteIds, onToggleFavourite }) {
  if (photos.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-stone-900/15 bg-white/45 px-6 py-12 text-center text-stone-700 shadow-[0_20px_60px_rgba(107,67,37,0.08)]">
        No photos match the current search.
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavourite={favouriteIds.includes(photo.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </section>
  );
}
