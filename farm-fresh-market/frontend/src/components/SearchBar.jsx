import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBar({ initialValue = "", size = "default" }) {
  const [term, setTerm] = useState(initialValue);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = term.trim();
    if (trimmed.length === 0) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  const heightClass = size === "large" ? "h-14" : "h-11";

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex ${heightClass} w-full items-center gap-2 rounded-full border border-forest-200 bg-white px-4 shadow-card focus-within:border-forest-500`}
      role="search"
      aria-label="Search products and categories"
    >
      <Search size={18} className="text-forest-500 shrink-0" />
      <input
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search for milk, eggs, prawns, chicken..."
        className="w-full bg-transparent text-sm text-bark placeholder:text-bark/40 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-forest-800 px-4 py-1.5 text-xs font-semibold text-cream transition hover:bg-forest-700 sm:text-sm"
      >
        Search
      </button>
    </form>
  );
}
