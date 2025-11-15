import { useEffect, useState } from "react";
import { AuthorsAPI } from './../api/author';
import type { Author } from './../types/author';

export function useAuthors() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    AuthorsAPI.getAll()
      .then(response => setAuthors(response))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { authors, loading, error };
}
