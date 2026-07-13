import { useEffect, useState, useCallback } from "react";
import NavBar from "../components/NavBar";
import SearchBar from "../components/SearchBar";
import HeroBanner from "../components/HeroBanner";
import CategorySection from "../components/CategorySection";
import ProductSection from "../components/ProductSection";
import { getCategories } from "../api/categories";
import { getFeaturedProducts, getPopularProducts } from "../api/products";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(true);
  const [catError, setCatError] = useState(null);

  const [featured, setFeatured] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [featuredError, setFeaturedError] = useState(null);

  const [popular, setPopular] = useState([]);
  const [popularLoading, setPopularLoading] = useState(true);
  const [popularError, setPopularError] = useState(null);

  const loadCategories = useCallback(() => {
    setCatLoading(true);
    setCatError(null);
    getCategories()
      .then(setCategories)
      .catch((err) => setCatError(err.message))
      .finally(() => setCatLoading(false));
  }, []);

  const loadFeatured = useCallback(() => {
    setFeaturedLoading(true);
    setFeaturedError(null);
    getFeaturedProducts(10)
      .then(setFeatured)
      .catch((err) => setFeaturedError(err.message))
      .finally(() => setFeaturedLoading(false));
  }, []);

  const loadPopular = useCallback(() => {
    setPopularLoading(true);
    setPopularError(null);
    getPopularProducts(10)
      .then(setPopular)
      .catch((err) => setPopularError(err.message))
      .finally(() => setPopularLoading(false));
  }, []);

  useEffect(() => {
    loadCategories();
    loadFeatured();
    loadPopular();
  }, [loadCategories, loadFeatured, loadPopular]);

  return (
    <>
      <NavBar categories={categories} />
      <main>
        <div className="border-b border-forest-100 bg-white/60 py-4">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <SearchBar />
          </div>
        </div>

        <HeroBanner />

        <CategorySection
          categories={categories}
          loading={catLoading}
          error={catError}
          onRetry={loadCategories}
        />

        <ProductSection
          eyebrow="Handpicked for you"
          title="Featured Products"
          products={featured}
          loading={featuredLoading}
          error={featuredError}
          onRetry={loadFeatured}
        />

        <ProductSection
          eyebrow="Customer favourites"
          title="Popular Products"
          products={popular}
          loading={popularLoading}
          error={popularError}
          onRetry={loadPopular}
        />
      </main>
    </>
  );
}
