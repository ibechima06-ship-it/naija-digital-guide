import { useState } from 'react';
import { Lock, Loader2, LogOut, Plus, Pencil, Trash2, Eye, EyeOff, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { supabase, type Article } from '@/lib/supabase';
import { CATEGORIES } from '@/lib/content';
import { useSeo } from '@/lib/seo';

interface Draft {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string;
  image_url: string;
  author: string;
  seo_title: string;
  seo_description: string;
  featured: boolean;
  trending: boolean;
  published: boolean;
}

const EMPTY_DRAFT: Draft = {
  slug: '',
  title: '',
  excerpt: '',
  body: '',
  category: 'ai-tools',
  tags: '',
  image_url: '',
  author: 'Editorial Team',
  seo_title: '',
  seo_description: '',
  featured: false,
  trending: false,
  published: true,
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export default function Admin() {
  useSeo({
    title: 'Admin Dashboard',
    description: 'Content management for Naija Digital Guide.',
    });

  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [articles, setArticles] = useState<Article[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function loadArticles() {
    const { data, error: err } = await supabase
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false });
    if (err) {
      setError('Could not load articles.');
      return;
    }
    setArticles((data ?? []) as Article[]);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { data, error: err } = await supabase.rpc('admin_check_password', {
      password,
    });
    setBusy(false);
    if (err || data !== true) {
      setError('Incorrect password. Try again.');
      return;
    }
    setLoggedIn(true);
    await loadArticles();
  }

  function logout() {
    setLoggedIn(false);
    setPassword('');
    setDraft(null);
  }

  async function saveDraft() {
    if (!draft) return;
    if (!draft.title.trim() || !draft.slug.trim() || !draft.excerpt.trim() || !draft.body.trim()) {
      setError('Title, URL slug, excerpt and body are required.');
      return;
    }
    setBusy(true);
    setError('');
    const { error: err } = await supabase.rpc('admin_upsert_article', {
      password,
      payload: {
        slug: slugify(draft.slug),
        title: draft.title,
        excerpt: draft.excerpt,
        body: draft.body,
        category: draft.category,
        tags: draft.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        image_url: draft.image_url,
        author: draft.author,
        seo_title: draft.seo_title,
        seo_description: draft.seo_description,
        featured: draft.featured,
        trending: draft.trending,
        published: draft.published,
      },
    });
    setBusy(false);
    if (err) {
      setError('Could not save the article. Check the fields and try again.');
      return;
    }
    setNotice('Article saved.');
    setDraft(null);
    await loadArticles();
  }

  async function deleteArticle(article: Article) {
    if (!window.confirm(`Delete “${article.title}”? This cannot be undone.`)) return;
    setBusy(true);
    const { error: err } = await supabase.rpc('admin_delete_article', {
      password,
      article_slug: article.slug,
    });
    setBusy(false);
    if (err) {
      setError('Could not delete the article.');
      return;
    }
    setNotice('Article deleted.');
    await loadArticles();
  }

  function editArticle(a: Article) {
    setDraft({
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      body: a.body,
      category: a.category,
      tags: a.tags.join(', '),
      image_url: a.image_url ?? '',
      author: a.author,
      seo_title: a.seo_title ?? '',
      seo_description: a.seo_description ?? '',
      featured: a.featured,
      trending: a.trending,
      published: a.published,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (!loggedIn) {
    return (
      <div className="container-site flex max-w-md flex-col py-24">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-navy-900">
          <Lock className="h-6 w-6 text-sky-600" /> Admin Login
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Owner access only. Enter the admin password to manage articles.
        </p>
        <form onSubmit={handleLogin} className="mt-8 flex flex-col gap-4">
          <label htmlFor="admin-pass" className="text-sm font-semibold text-navy-900">
            Password
          </label>
          <input
            id="admin-pass"
            type="password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && (
            <p role="alert" className="flex items-center gap-2 text-sm text-red-700">
              <AlertTriangle className="h-4 w-4" /> {error}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container-site max-w-4xl py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-navy-900">Content Manager</h1>
        <button onClick={logout} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-navy-900">
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>

      {notice && (
        <p role="status" className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
          <CheckCircle2 className="h-4 w-4" /> {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          <AlertTriangle className="h-4 w-4" /> {error}
        </p>
      )}

      {!draft && (
        <button
          onClick={() => { setDraft({ ...EMPTY_DRAFT }); setError(''); setNotice(''); }}
          className="btn-primary mt-6"
        >
          <Plus className="h-4 w-4" /> New article
        </button>
      )}

      {draft && (
        <form
          onSubmit={(e) => { e.preventDefault(); saveDraft(); }}
          className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-navy-900">
            {articles.some((a) => a.slug === slugify(draft.slug)) ? 'Edit article' : 'New article'}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="d-title" className="mb-1 block text-sm font-semibold text-navy-900">Title</label>
              <input id="d-title" className="input-field" value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value, slug: draft.slug || slugify(e.target.value) })} required />
            </div>
            <div>
              <label htmlFor="d-slug" className="mb-1 block text-sm font-semibold text-navy-900">URL slug</label>
              <input id="d-slug" className="input-field" value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })} required />
            </div>
          </div>
          <div>
            <label htmlFor="d-excerpt" className="mb-1 block text-sm font-semibold text-navy-900">Excerpt</label>
            <textarea id="d-excerpt" rows={2} className="input-field" value={draft.excerpt}
              onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} required />
          </div>
          <div>
            <label htmlFor="d-body" className="mb-1 block text-sm font-semibold text-navy-900">
              Body (use ## for headings, - for lists)
            </label>
            <textarea id="d-body" rows={10} className="input-field font-mono text-sm" value={draft.body}
              onChange={(e) => setDraft({ ...draft, body: e.target.value })} required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="d-cat" className="mb-1 block text-sm font-semibold text-navy-900">Category</label>
              <select id="d-cat" className="input-field" value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="d-tags" className="mb-1 block text-sm font-semibold text-navy-900">Tags (comma separated)</label>
              <input id="d-tags" className="input-field" value={draft.tags}
                onChange={(e) => setDraft({ ...draft, tags: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="d-img" className="mb-1 block text-sm font-semibold text-navy-900">Image URL (optional)</label>
              <input id="d-img" type="url" className="input-field" value={draft.image_url}
                onChange={(e) => setDraft({ ...draft, image_url: e.target.value })} />
            </div>
            <div>
              <label htmlFor="d-author" className="mb-1 block text-sm font-semibold text-navy-900">Author</label>
              <input id="d-author" className="input-field" value={draft.author}
                onChange={(e) => setDraft({ ...draft, author: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="d-seot" className="mb-1 block text-sm font-semibold text-navy-900">SEO title</label>
              <input id="d-seot" className="input-field" value={draft.seo_title}
                onChange={(e) => setDraft({ ...draft, seo_title: e.target.value })} />
            </div>
            <div>
              <label htmlFor="d-seod" className="mb-1 block text-sm font-semibold text-navy-900">SEO description</label>
              <input id="d-seod" className="input-field" value={draft.seo_description}
                onChange={(e) => setDraft({ ...draft, seo_description: e.target.value })} />
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm font-medium text-navy-900">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={draft.published}
                onChange={(e) => setDraft({ ...draft, published: e.target.checked })} />
              Published {draft.published ? <Eye className="h-4 w-4 text-green-600" /> : <EyeOff className="h-4 w-4 text-slate-400" />}
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={draft.featured}
                onChange={(e) => setDraft({ ...draft, featured: e.target.checked })} />
              Featured
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={draft.trending}
                onChange={(e) => setDraft({ ...draft, trending: e.target.checked })} />
              Trending
            </label>
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Save article
            </button>
            <button type="button" onClick={() => setDraft(null)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      <h2 className="mt-12 text-lg font-bold text-navy-900">
        All articles ({articles.length})
      </h2>
      <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {articles.map((a) => (
          <li key={a.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-navy-900">{a.title}</p>
              <p className="text-xs text-slate-500">
                /{a.category} • {a.published ? 'Published' : 'Draft'}
                {a.featured ? ' • Featured' : ''}{a.trending ? ' • Trending' : ''}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => editArticle(a)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-sky-400">
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button onClick={() => deleteArticle(a)} className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
