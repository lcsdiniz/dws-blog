import type { Post } from "../types/post";
import { apiGet } from "./http";

export const PostsAPI = {
  getAll: () => apiGet<Post[]>("/posts"),
  getById: (id: string) => apiGet<Post>(`/posts/${id}`),
};