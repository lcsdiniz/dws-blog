import { useEffect, useState } from "react";
import Card from "../ui/Card";
import type { Post } from "../../types/post";
import { PostsAPI } from "../../api/posts";
import { formatDate } from "../../utils/formatDate";

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    PostsAPI.getAll().then(setPosts).catch(console.error);
  }, []);

  return (
    <div className="posts">
      <div className="posts__grid">
        {posts.map((post: Post) => (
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
