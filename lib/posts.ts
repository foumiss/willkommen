import { samplePosts, type Post } from '@/lib/sample-posts';
import { hasSupabase, supabase } from '@/lib/supabase';

function normalize(row: any): Post {
  return {
    id: String(row.id),
    slug: row.slug,
    title: row.title,
    category: row.category,
    location: row.location,
    excerpt: row.excerpt,
    content: row.content,
    image: row.image,
    featured: Boolean(row.featured),
    publishedAt: row.published_at ?? row.publishedAt ?? new Date().toISOString().slice(0, 10)
  };
}

export async function getPosts(): Promise<Post[]> {
  if (!hasSupabase || !supabase) {
    return samplePosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('published_at', { ascending: false });

  if (error || !data) {
    return samplePosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  return data.map(normalize);
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug);
}
