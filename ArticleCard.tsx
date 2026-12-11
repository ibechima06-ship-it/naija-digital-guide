import { Link } from 'react-router-dom';
import { Clock, TrendingUp } from 'lucide-react';
import type { Article } from '@/lib/supabase';
import { CategoryBadge, formatDate } from '@/lib/content';

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/article/${article.slug}`}
        className="block aspect-[16/9] overflow-hidden bg-navy-50"
        aria-label={article.title}
      >
        {article.image_url ? (
          <img
            src={article.image_url}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-navy-300">
            <TrendingUp className="h-10 w-10" />
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <CategoryBadge slug={article.category} />
          {article.trending && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
              <TrendingUp className="h-3.5 w-3.5" /> Trending
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900">
          <Link
            to={`/article/${article.slug}`}
            className="transition group-hover:text-sky-700"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{article.author}</span>
          <span aria-hidden>•</span>
          <time dateTime={article.created_at}>
            {formatDate(article.created_at)}
          </time>
          <span aria-hidden>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {article.reading_minutes} min
          </span>
        </div>
      </div>
    </article>
  );
}
