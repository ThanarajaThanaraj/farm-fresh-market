import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getCategory, getProductsByCategory } from "../api/categories";
import { getCategories } from "../api/categories";

export default function CategoryPage() {
  const { id } = useParams();

  const [allCategories, setAllCategories] = useState([]);
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    Promise.all([getCategory(id), getProductsByCategory(id)])
      .then(([cat, prodPage]) => {
        setCategory(cat);
        setProducts(prodPage.items);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    getCategories().then(setAllCategories).catch(() => {});
  }, []);

  return (
    <>
      <NavBar categories={allCategories} />
      <main>
        <div className="border-b border-forest-100 bg-white/60 py-4">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SearchBar />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-forest-700 hover:text-forest-900"
          >
            <ChevronLeft size={16} /> Back to Home
          </Link>

          {loading && <Loader label="Fetching this category's produce..." />}
          {!loading && error && <ErrorMessage message={error} onRetry={load} />}

          {!loading && !error && category && (
            <>
              <div className="mb-6 flex items-center gap-4 rounded-organic bg-forest-50 p-4">
                <img
                  src={category.category_image}
                  alt={category.category_name}
                  className="h-20 w-20 rounded-2xl object-cover"
                />
                <div>
                  <h1 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                    {category.category_name}
                  </h1>
                  <p className="text-sm text-forest-700/70">
                    {category.product_count}{" "}
                    {category.product_count === 1 ? "product" : "products"} available
                  </p>
                </div>
              </div>

              {products.length === 0 ? (
                <p className="rounded-organic bg-forest-50 px-6 py-10 text-center text-sm text-forest-700/70">
                  No products in this category yet. Check back soon.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {products.map((p) => (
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
