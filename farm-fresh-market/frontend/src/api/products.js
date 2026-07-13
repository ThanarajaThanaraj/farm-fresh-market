import apiClient from "./client";

/** Get featured products for the home page. */
export async function getFeaturedProducts(limit = 12) {
  const { data } = await apiClient.get("/products/featured", { params: { limit } });
  return data;
}

/** Get popular products for the home page. */
export async function getPopularProducts(limit = 12) {
  const { data } = await apiClient.get("/products/popular", { params: { limit } });
  return data;
}

/** Search products by product name or category name. */
export async function searchProducts(query, page = 1, pageSize = 20) {
  const { data } = await apiClient.get("/products/search", {
    params: { q: query, page, page_size: pageSize },
  });
  return data;
}

/** Get a single product's details. */
export async function getProduct(productId) {
  const { data } = await apiClient.get(`/products/${productId}`);
  return data;
}
