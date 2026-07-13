import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, ShoppingCart, PackageX } from "lucide-react";
import NavBar from "../components/NavBar";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getProduct } from "../api/products";
import { getCategories } from "../api/categories";
import { useCart } from "../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    getProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  const outOfStock = product ? product.stock <= 0 : false;

  return (
    <>
      <NavBar categories={categories} />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-forest-700 hover:text-forest-900"
        >
          <ChevronLeft size={16} /> Back to Home
        </Link>

        {loading && <Loader label="Fetching product details..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={load} />}

        {!loading && !error && product && (
          <div className="grid grid-cols-1 gap-8 rounded-organic bg-white p-6 shadow-card md:grid-cols-2">
            <div className="aspect-square overflow-hidden rounded-organic bg-forest-50">
              <img
                src={product.product_image}
                alt={product.product_name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col">
              {product.category_name && (
                <Link
                  to={`/category/${product.category_id}`}
                  className="mb-2 w-fit rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700 hover:bg-forest-100"
                >
                  {product.category_name}
                </Link>
              )}
              <h1 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
                {product.product_name}
              </h1>
              {product.description && (
                <p className="mt-2 text-sm text-bark/70">{product.description}</p>
              )}

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-3xl font-semibold text-forest-800">
                  ₹{Number(product.price).toFixed(2)}
                </span>
                <span className="text-sm text-bark/50">/ {product.unit}</span>
              </div>

              <p
                className={`mt-2 text-sm font-medium ${
                  outOfStock ? "text-red-600" : "text-forest-600/80"
                }`}
              >
                {outOfStock
                  ? "Out of stock"
                  : `${product.stock} ${product.unit} available`}
              </p>

              <button
                onClick={() => addToCart(product)}
                disabled={outOfStock}
                className="mt-6 flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-cream transition hover:bg-forest-700 disabled:cursor-not-allowed disabled:bg-forest-200 disabled:text-forest-500"
              >
                {outOfStock ? <PackageX size={16} /> : <ShoppingCart size={16} />}
                {outOfStock ? "Unavailable" : "Add to Cart"}
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
