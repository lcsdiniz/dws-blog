import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import ArrowLeft from "../components/ui/icons/ArrowLeft";
import type { Post } from "../types/post";
import { PostsAPI } from "../api/posts";
import { formatDate } from "../utils/formatDate";
import { usePosts } from "../hooks/usePosts";
import sortPostsByTime from "../utils/sortPostsByTime";

export default function Post() {
  const [post, setPost] = useState<Post | null>(null);

  const { posts } = usePosts();
  const sortedPosts = useMemo(() => sortPostsByTime(posts), [posts]);

  const params = useParams();

  useEffect(() => {
    if (!params.id) return;
    PostsAPI.getById(params.id).then(setPost).catch(console.error);
  }, [params.id]);

  return (
    <div className="post">
      <div className="post__back">
        <Link to="/">
          <button className="post__back-btn">
            <ArrowLeft />
            Back
          </button>
        </Link>
      </div>

      {post && (
        <div className="post__content">
          <h1 className="post__title">
            {post.title}
          </h1>

          <div className="post__article">
            <div className="post__author">
              <div className="post__author-img">
                <img src={post.author.profilePicture} alt="Author" />
              </div>
              <div className="post__author-info">
                <h3>
                  Written by: <span className="post__author-name">{post.author.name}</span>
                </h3>
                <h4 className="post__date">{formatDate(post.createdAt)}</h4>
              </div>
            </div>

            <img className="post__image" src={post.thumbnail_url} alt="Article" />

            <div className="post__text">
              <p>
                {post.content}
              </p>
            </div>
          </div>

          <div className="post__latest">
            <h2 className="post__latest-title">Latest articles</h2>

            <div className="post__latest-grid">
              {sortedPosts.map(({ id, createdAt, author, title, thumbnail_url, content, categories }: Post) => (
                <div className="post__latest-item" key={id}>
                  <Card
                    id={id}
                    date={formatDate(createdAt)}
                    name={author.name}
                    title={title}
                    thumbnail={thumbnail_url}
                    content={content}
                    categories={categories}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="post__sidebar"></div>
    </div>
  );
}
