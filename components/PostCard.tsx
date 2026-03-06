import Link from 'next/link';
import type { Post } from '@/lib/sample-posts';

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="card">
      <img src={post.image} alt={post.title} />
      <div className="card-content">
        <div className="eyebrow">{post.category} · {post.location}</div>
        <h3 className="card-title"><Link href={`/article/${post.slug}`}>{post.title}</Link></h3>
        <p className="excerpt">{post.excerpt}</p>
      </div>
    </article>
  );
}
