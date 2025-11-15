import type { Post } from "../types/post";

export default function sortPostsByTime(posts: Post[]): Post[] {
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 3);
}