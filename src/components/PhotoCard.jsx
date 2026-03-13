function HeartButton({ active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? "Remove from favourites" : "Add to favourites"}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${
        active
          ? "border-orange-800/20 bg-orange-700 text-orange-50 shadow-[0_10px_24px_rgba(154,82,44,0.28)]"
          : "border-stone-900/10 bg-white/80 text-stone-500 hover:border-orange-700/40 hover:text-orange-800"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M12 21s-6.716-4.35-9.193-8.1C.91 10.028 1.427 5.98 5.21 4.36c2.182-.934 4.663-.224 6.058 1.62 1.395-1.844 3.876-2.554 6.058-1.62 3.782 1.62 4.3 5.668 2.403 8.54C18.716 16.65 12 21 12 21Z" />
      </svg>
    </button>
  );
}

export function PhotoCard({ photo, isFavourite, onToggleFavourite }) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-stone-900/10 bg-[linear-gradient(180deg,rgba(255,252,247,0.98),rgba(247,236,220,0.94))] shadow-[0_24px_80px_rgba(110,70,42,0.14)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(110,70,42,0.18)]">
      <img
        src={photo.download_url}
        alt={`Photo by ${photo.author}`}
        className="h-72 w-full object-cover"
      />
      <div className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.35em] text-orange-800/70">
            Author
          </p>
          <h2 className="truncate pt-2 text-lg font-semibold text-stone-900">
            {photo.author}
          </h2>
        </div>
        <HeartButton
          active={isFavourite}
          onClick={() => onToggleFavourite(photo.id)}
        />
      </div>
    </article>
  );
}
