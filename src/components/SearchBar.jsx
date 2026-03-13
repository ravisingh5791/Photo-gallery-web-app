export function SearchBar({ value, onChange }) {
  return (
    <div className="mt-8">
      <label
        htmlFor="search"
        className="mb-3 block text-xs font-semibold uppercase tracking-[0.35em] text-stone-700"
      >
        Search by author
      </label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Type an author name..."
        className="w-full rounded-[1.4rem] border border-stone-900/10 bg-white/70 px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] focus:border-orange-700 focus:bg-white"
      />
    </div>
  );
}
