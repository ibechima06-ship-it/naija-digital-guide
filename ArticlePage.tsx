import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Calendar,
  User,
  ArrowLeft,
  Share2,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import { fetchArticleBySlug, fetchArticles, type Article } from '@/lib/supabase';
import { renderArticleBody, CategoryBadge, formatDate, categoryBySlug } from '@/lib/content';
import { useSeo } from '@/lib/seo';
import { ArticleCard } from '@/components/ArticleCard';
import Newsletter from '@/components/Newsletter';

export default function ArticlePage() {
  const { slug = '' } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  useSeo({
    title: article?.seo_title || article?.title || 'Article',
    description:
      article?.seo_description || article?.excerpt || 'Naija Digital Guide article.',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    setArticle(null);
    fetchArticleBySlug(slug)
      .then((data) => {
        if (!active) return;
        if (!data) {
          setNotFound(true);
        } else {
          setArticle(data);
          fetchArticles({ category: data.category }).then((rel) => {
            if (active) setRelated(rel.filter((r) => r.id !== data.id).slice(0, 3));
          });
        }
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  function share() {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: article?.title ?? '', url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-32 text-navy-700">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (notFound || !article) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="text-3xl font-extrabold text-navy-900">
          Article not found
        </h1>
        <p className="mt-3 text-slate-600">
          The article you are looking for may have been moved or unpublished.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to homepage
        </Link>
      </div>
    );
  }

  return (
    <article>
      <header className="bg-navy-950 py-12">
        <div className="container-site max-w-3xl">
          <CategoryBadge slug={article.category} className="!bg-sky-500 !text-navy-950" />
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-sky-300" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-sky-300" />
              <time dateTime={article.created_at}>
                {formatDate(article.created_at)}
              </time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-sky-300" />{' '}
              {article.reading_minutes} min read
            </span>
          </div>
        </div>
      </header>

      <div className="container-site max-w-3xl">
        {article.image_url && (
          <img
            src={article.image_url}
            alt={article.title}
            className="-mt-8 w-full rounded-2xl object-cover shadow-lg aspect-[2/1]"
          />
        )}

        <div className="mt-8 flex items-center justify-between border-b border-slate-200 pb-6">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
              >
                #{tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-700"
          >
            <Share2 className="h-4 w-4" />
            {copied ? 'Link copied!' : 'Share'}
          </button>
        </div>

        <p className="mt-6 border-l-4 border-sky-400 pl-4 text-lg font-medium leading-relaxed text-navy-900">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-col gap-4 pb-4 text-base">
          {renderArticleBody(article.body)}
        </div>

        <div className="my-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          <strong>Disclaimer:</strong> This article is for education only. We
          distinguish verified opportunities from unverified claims and never
          promise guaranteed income. Always do your own research.
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-slate-50 py-12" aria-labelledby="related-heading">
          <div className="container-site">
            <h2
              id="related-heading"
              className="text-xl font-extrabold text-navy-900"
            >
              More in {categoryBySlug(article.category)?.name}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </article>
  );
}
