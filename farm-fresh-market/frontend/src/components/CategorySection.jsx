import CategoryCard from "./CategoryCard";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

export default function CategorySection({ categories, loading, error, onRetry }) {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-wheat-600">
            Shop by
          </span>
          <h2 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
            Category
          </h2>
        </div>
      </div>

      {loading && <Loader label="Gathering categories..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={onRetry} />}
      {!loading && !error && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </section>
  );
}
