import { useEffect, useState } from "react";
import { PostsAPI } from "../api/posts";
import type { Post } from "../types/post";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    PostsAPI.getAll()
      .then(response => setPosts(response))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { posts, loading, error };
}
