import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { PostCard } from '@/components/PostCard';
import { getPosts } from '@/lib/posts';

export default async function HomePage() {
  const posts = await getPosts();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const side = posts.filter((post) => post.slug !== featured.slug).slice(0, 3);
  const destinations = posts.filter((post) => post.category === 'Reiseziele');
  const food = posts.filter((post) => post.category !== 'Reiseziele');

  return (
    <main>
      <SiteHeader />

      <section className="container hero">
        <article className="hero-card">
          <img className="hero-image" src={featured.image} alt={featured.title} />
          <div className="hero-content">
            <div className="eyebrow">Featured · {featured.location}</div>
            <h2 className="hero-title"><Link href={`/article/${featured.slug}`}>{featured.title}</Link></h2>
            <p className="excerpt">{featured.excerpt}</p>
          </div>
        </article>

        <div className="side-stack">
          {side.map((post) => (
            <article className="mini-card" key={post.id}>
              <img src={post.image} alt={post.title} />
              <div className="mini-card-content">
                <div className="eyebrow">{post.category}</div>
                <h3 className="card-title" style={{ fontSize: '28px' }}>
                  <Link href={`/article/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="small-copy">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="destinations">
        <div className="container">
          <div className="section-label">Reiseziele</div>
          <div className="grid-3">
            {destinations.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        </div>
      </section>

      <section className="section" id="food">
        <div className="container">
          <div className="section-label">Essen & lokale Spezialitäten</div>
          <div className="grid-3">
            {food.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="section-label">Ready for Vercel</div>
          <p className="footer-copy">
            To publish new topics without editing code, connect Supabase and use the admin page. Without Supabase, the
            site still works with built-in sample posts and can be updated by editing the content file.
          </p>
        </div>
      </footer>
    </main>
  );
}
