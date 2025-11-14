import type { Category } from "../types/category";
import { apiGet } from "./http";

export const CategoriesAPI = {
  getAll: () => apiGet<Category[]>("/categories"),
  getById: (id: string) => apiGet<Category>(`/categories/${id}`),
};