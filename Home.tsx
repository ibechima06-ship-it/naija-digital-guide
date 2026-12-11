import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Wallet,
  GraduationCap,
  Smartphone,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Clock,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { fetchArticles, type Article } from '@/lib/supabase';
import { CATEGORIES, formatDate } from '@/lib/content';
import { useSeo } from '@/lib/seo';
import { ArticleCard } from '@/components/ArticleCard';
import SearchBar from '@/components/SearchBar';

const CATEGORY_ICONS: Record<string, typeof Sparkles> = {
  'ai-tools': Sparkles,
  'make-money-online': Wallet,
  'digital-skills': GraduationCap,
  technology: Smartphone,
  'student-resources': BookOpen,
};

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useSeo({
    title: 'Naija Digital Guide | Learn Digital Skills. Discover AI.',
    description:
      'Your trusted guide to AI tools, digital skills and legitimate online opportunities in Nigeria and across Africa.',
  });

  useEffect(() => {
    let active = true;
    fetchArticles()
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
  }, []);

  const featured = articles.find((a) => a.featured) ?? articles[0];
  const trending = articles.filter((a) => a.trending && a.id !== featured?.id).slice(0, 3);
  const latest = articles.filter(
    (a) => a.id !== featured?.id && !trending.some((t) => t.id === a.id)
  );
  const counts = articles.reduce<Record<string, number>>((acc, a) => {
    acc[a.category] = (acc[a.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/6476270/pexels-photo-6476270.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/90 to-sky-900/70" aria-hidden />
        <div className="container-site relative flex flex-col items-center gap-6 py-20 text-center sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-navy-900/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <ShieldCheck className="h-4 w-4" /> Verified guides, no hype
          </span>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your Guide to Digital Opportunities in Africa
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Learn Digital Skills. Discover AI. Find Real Opportunities. We
            test the tools, explain the skills and flag the scams — so you
            can grow with confidence.
          </p>
          <SearchBar />
          <div className="mt-2 flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/category/ai-tools" className="btn-secondary !bg-white/95">
              Explore AI Tools <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/category/make-money-online"
              className="inline-flex items-center gap-2 rounded-lg border border-sky-400/50 px-6 py-3 font-semibold text-sky-200 transition hover:bg-sky-500/10"
            >
              Earning Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Featured + trending */}
      <section className="container-site py-14" aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="sr-only">
          Featured and trending articles
        </h2>
        {loading ? (
          <div className="flex justify-center py-16 text-navy-700">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center gap-2 py-16 text-red-700">
            <AlertTriangle className="h-5 w-5" /> {error}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {featured && (
              <article className="group relative overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-1">
                <Link to={`/article/${featured.slug}`} className="block">
                  <div className="relative aspect-[16/9] lg:h-full lg:aspect-auto lg:min-h-[380px]">
                    {featured.image_url && (
                      <img
                        src={featured.image_url}
                        alt={featured.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent"
                      aria-hidden
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <span className="inline-flex items-center rounded-full bg-sky-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy-950">
                        Featured
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                        {featured.title}
                      </h3>
                      <p className="mt-2 hidden max-w-xl text-sm text-slate-200 sm:block">
                        {featured.excerpt}
                      </p>
                      <p className="mt-3 flex items-center gap-2 text-xs text-slate-300">
                        <Clock className="h-4 w-4" />
                        {formatDate(featured.created_at)} •{' '}
                        {featured.reading_minutes} min read
                      </p>
                    </div>
                  </div>
                </Link>
              </article>
            )}
            <div className="flex flex-col gap-4">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy-900">
                <Sparkles className="h-4 w-4 text-sky-600" /> Trending now
              </h3>
              {trending.map((a) => (
                <Link
                  key={a.id}
                  to={`/article/${a.slug}`}
                  className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-sky-300 hover:shadow-md"
                >
                  {a.image_url && (
                    <img
                      src={a.image_url}
                      alt=""
                      loading="lazy"
                      className="h-20 w-24 flex-shrink-0 rounded-lg object-cover"
                    />
                  )}
                  <div>
                    <h4 className="text-sm font-bold leading-snug text-navy-900 group-hover:text-sky-700">
                      {a.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      {formatDate(a.created_at)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Latest articles */}
      <section className="bg-slate-50 py-14" aria-labelledby="latest-heading">
        <div className="container-site">
          <div className="flex items-end justify-between">
            <h2
              id="latest-heading"
              className="text-2xl font-extrabold text-navy-900 sm:text-3xl"
            >
              Latest Articles
            </h2>
            <Link
              to="/category/ai-tools"
              className="hidden items-center gap-1 text-sm font-semibold text-sky-700 hover:text-navy-900 sm:inline-flex"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(loading ? Array.from({ length: 3 }) : latest.slice(0, 6)).map(
              (item, i) =>
                item ? (
                  <ArticleCard key={(item as Article).id} article={item as Article} />
                ) : (
                  <div
                    key={i}
                    className="h-72 animate-pulse rounded-xl bg-slate-200"
                  />
                )
            )}
          </div>
        </div>
      </section>

      {/* Popular categories */}
      <section className="container-site py-14" aria-labelledby="categories-heading">
        <h2
          id="categories-heading"
          className="text-2xl font-extrabold text-navy-900 sm:text-3xl"
        >
          Popular Categories
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.slug] ?? BookOpen;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-50 text-navy-800 transition group-hover:bg-sky-100 group-hover:text-sky-700">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-bold text-navy-900">{cat.name}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {counts[cat.slug] ?? 0} article
                  {(counts[cat.slug] ?? 0) === 1 ? '' : 's'}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
