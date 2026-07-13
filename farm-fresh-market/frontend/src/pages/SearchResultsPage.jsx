import { useEffect, useState, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { searchProducts } from "../api/products";
import { getCategories } from "../api/categories";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [categories, setCategories] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    if (!query) {
      setResults({ items: [], total: 0 });
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    searchProducts(query)
      .then(setResults)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  return (
    <>
      <NavBar categories={categories} />
      <main>
        <div className="border-b border-forest-100 bg-white/60 py-4">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SearchBar initialValue={query} />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-forest-700 hover:text-forest-900"
          >
            <ChevronLeft size={16} /> Back to Home
          </Link>

          <h1 className="mb-1 font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
            Results for &ldquo;{query}&rdquo;
          </h1>

          {loading && <Loader label="Searching the shelves..." />}
          {!loading && error && <ErrorMessage message={error} onRetry={load} />}

          {!loading && !error && results && (
            <>
              <p className="mb-6 text-sm text-forest-700/70">
                {results.total} {results.total === 1 ? "match" : "matches"} found
              </p>
              {results.items.length === 0 ? (
                <p className="rounded-organic bg-forest-50 px-6 py-10 text-center text-sm text-forest-700/70">
                  No products matched your search. Try a different name or
                  category.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {results.items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}
