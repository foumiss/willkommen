'use client';

import { useMemo, useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { hasSupabase, supabase } from '@/lib/supabase';

const initialState = {
  title: '',
  slug: '',
  category: 'Reiseziele',
  location: '',
  excerpt: '',
  image: '',
  content: ''
};

export default function AdminPage() {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState('');
  const connected = useMemo(() => hasSupabase && supabase, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!connected || !supabase) {
      setMessage('Supabase is not connected yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to use live publishing.');
      return;
    }

    const { error } = await supabase.from('posts').insert({
      title: form.title,
      slug: form.slug,
      category: form.category,
      location: form.location,
      excerpt: form.excerpt,
      image: form.image,
      content: form.content,
      featured: false,
      published_at: new Date().toISOString().slice(0, 10)
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage('Topic published successfully.');
    setForm(initialState);
  }

  return (
    <main>
      <SiteHeader />
      <section className="container section">
        <div className="section-label">Admin publishing</div>
        <div className="admin-box">
          <p className="small-copy">
            This page lets you publish new topics when Supabase is connected. On Vercel, add the two public Supabase
            environment variables and create the table shown in the README.
          </p>
          <form className="form-grid" onSubmit={onSubmit}>
            <input className="input" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <input className="input" placeholder="Slug (example: symi-colorful-jewel)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            <input className="input" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <input className="input" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <input className="input" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            <textarea className="textarea" placeholder="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
            <textarea className="textarea" placeholder="Full article content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
            <button className="button" type="submit">Publish topic</button>
          </form>
          {message ? <p className="small-copy" style={{ marginTop: 14 }}>{message}</p> : null}
        </div>
      </section>
    </main>
  );
}
