import type { Author } from "../types/author";
import { apiGet } from "./http";

export const AuthorsAPI = {
  getAll: () => apiGet<Author[]>("/authors"),
  getById: (id: string) => apiGet<Author>(`/authors/${id}`),
};