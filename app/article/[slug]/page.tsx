import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { getPostBySlug, getPosts } from '@/lib/posts';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) notFound();

  return (
    <main>
      <SiteHeader />
      <div className="container article-layout">
        <div className="eyebrow">{post.category} · {post.location}</div>
        <h1 className="article-title">{post.title}</h1>
        <p className="excerpt">{post.excerpt}</p>
        <img className="article-cover" src={post.image} alt={post.title} />
        <div className="article-content">
          {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <p className="small-copy"><Link href="/">← Back to homepage</Link></p>
      </div>
    </main>
  );
}
