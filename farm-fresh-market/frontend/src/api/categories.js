import apiClient from "./client";

/** Get all active categories with product counts. */
export async function getCategories() {
  const { data } = await apiClient.get("/categories");
  return data;
}

/** Get a single category by id. */
export async function getCategory(categoryId) {
  const { data } = await apiClient.get(`/categories/${categoryId}`);
  return data;
}

/** Get paginated products belonging to a category. */
export async function getProductsByCategory(categoryId, page = 1, pageSize = 20) {
  const { data } = await apiClient.get(`/categories/${categoryId}/products`, {
    params: { page, page_size: pageSize },
  });
  return data;
}
