import { useEffect, useState } from "react";
import { CategoriesAPI } from "../api/category";
import type { Category } from "../types/category";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    CategoriesAPI.getAll()
      .then(response => setCategories(response))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
}
