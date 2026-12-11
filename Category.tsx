import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2, AlertTriangle } from 'lucide-react';
import { fetchArticles, type Article } from '@/lib/supabase';
import { categoryBySlug } from '@/lib/content';
import { useSeo } from '@/lib/seo';
import { ArticleCard } from '@/components/ArticleCard';

export default function Category() {
  const { slug = '' } = useParams();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const cat = categoryBySlug(slug);

  useSeo({
    title: cat ? `${cat.name} Guides` : 'Category',
    description: cat?.description ?? 'Guides from Naija Digital Guide.',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchArticles({ category: slug })
      .then((data) => {
        if (active) setArticles(data);
      })
      .catch(() => {
        if (active) setError('Articles could not be loaded. Please refresh.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <div>
      <section className="bg-navy-950 py-14">
        <div className="container-site">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            {cat?.name ?? 'Category'}
          </h1>
          {cat && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {cat.description}
            </p>
          )}
        </div>
      </section>
      <section className="container-site py-12">
        {loading ? (
          <div className="flex justify-center py-16 text-navy-700">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center gap-2 py-16 text-red-700">
            <AlertTriangle className="h-5 w-5" /> {error}
          </div>
        ) : articles.length === 0 ? (
          <p className="py-16 text-center text-slate-600">
            No articles in this category yet. Check back soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
