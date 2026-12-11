import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2, SearchX } from 'lucide-react';
import { fetchArticles, type Article } from '@/lib/supabase';
import { useSeo } from '@/lib/seo';
import { ArticleCard } from '@/components/ArticleCard';
import SearchBar from '@/components/SearchBar';

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useSeo({
    title: query ? `Search: ${query}` : 'Search',
    description: 'Search articles on Naija Digital Guide.',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }
    fetchArticles({ search: query.trim() })
      .then((data) => {
        if (active) setResults(data);
      })
      .catch(() => {
        if (active) setResults([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [query]);

  return (
    <div>
      <section className="bg-navy-950 py-12">
        <div className="container-site flex flex-col items-center gap-4">
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
            Search
          </h1>
          <SearchBar initialQuery={query} />
        </div>
      </section>
      <section className="container-site py-12">
        {loading ? (
          <div className="flex justify-center py-16 text-navy-700">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-slate-600">
            <SearchX className="h-10 w-10 text-slate-400" />
            <p>
              {query
                ? `No articles matched “${query}”. Try a different word.`
                : 'Type something in the search box above.'}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-slate-500">
              {results.length} result{results.length === 1 ? '' : 's'} for{' '}
              <strong>“{query}”</strong>
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
