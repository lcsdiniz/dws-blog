import Card from "../ui/Card";
import { usePosts } from "../../hooks/usePosts";
import { formatDate } from "../../utils/formatDate";
import { useFilters } from "../../hooks/useFilters";
import { useMemo } from "react";

export default function Posts() {
  const { posts, loading } = usePosts();
  const { filters } = useFilters();

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchCategory =
        filters.categories.length === 0 ||
        post.categories.some(c => filters.categories.includes(c.id));

      const matchAuthor =
        filters.authors.length === 0 ||
        filters.authors.includes(post.author.id);

      return matchCategory && matchAuthor;
    });
  }, [posts, filters]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="posts">
      <div className="posts__grid">
        {filteredPosts.map(post => (
          <Card
            key={post.id}
            id={post.id}
            date={formatDate(post.updatedAt)}
            name={post.author.name}
            title={post.title}
            thumbnail={post.thumbnail_url}
            content={post.content}
            categories={post.categories}
          />
        ))}
      </div>
    </div>
  );
}
