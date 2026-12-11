import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

export interface CategoryDef {
  slug: string;
  name: string;
  description: string;
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: 'ai-tools',
    name: 'AI Tools',
    description:
      'Free and beginner-friendly AI tools, and how to use them on everyday devices.',
  },
  {
    slug: 'make-money-online',
    name: 'Make Money Online',
    description:
      'Verified, honest paths to online income - with clear scam warnings. We never promise guaranteed earnings.',
  },
  {
    slug: 'digital-skills',
    name: 'Digital Skills',
    description:
      'Practical learning paths for design, web, marketing and cybersecurity skills.',
  },
  {
    slug: 'technology',
    name: 'Technology',
    description:
      'Smartphone guides, app recommendations and plain-English tech explanations.',
  },
  {
    slug: 'student-resources',
    name: 'Student Resources',
    description:
      'Free learning platforms, study tools and educational resources for students.',
  },
];

export function categoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-NG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    return <span key={key}>{part}</span>;
  });
}

export function renderArticleBody(body: string): ReactNode[] {
  const lines = body.split('\n');
  const nodes: ReactNode[] = [];
  let listItems: string[] = [];
  let ordered = false;

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    const items = listItems.map((item, i) => (
      <li key={`${key}-li-${i}`}>{renderInline(item, `${key}-li-${i}`)}</li>
    ));
    nodes.push(
      ordered ? (
        <ol key={key} className="list-decimal space-y-2 pl-6">
          {items}
        </ol>
      ) : (
        <ul key={key} className="list-disc space-y-2 pl-6">
          {items}
        </ul>
      )
    );
    listItems = [];
  };

  lines.forEach((raw, index) => {
    const line = raw.trim();
    const key = `n-${index}`;
    if (line.startsWith('- ')) {
      if (ordered) flushList(`${key}-flush`);
      ordered = false;
      listItems.push(line.slice(2));
      return;
    }
    const numbered = line.match(/^(\d+)\.\s+(.*)$/);
    if (numbered) {
      if (!ordered && listItems.length > 0) flushList(`${key}-flush`);
      ordered = true;
      listItems.push(numbered[2]);
      return;
    }
    flushList(`${key}-flush`);
    if (line.startsWith('## ')) {
      nodes.push(
        <h2 key={key} className="mt-10 text-2xl font-bold text-navy-900">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith('# ')) {
      nodes.push(
        <h2 key={key} className="mt-10 text-2xl font-bold text-navy-900">
          {line.slice(2)}
        </h2>
      );
    } else if (line.length > 0) {
      nodes.push(
        <p key={key} className="leading-relaxed text-slate-700">
          {renderInline(line, key)}
        </p>
      );
    }
  });
  flushList('tail-flush');
  return nodes;
}

export function CategoryBadge({
  slug,
  className = '',
}: {
  slug: string;
  className?: string;
}) {
  const cat = categoryBySlug(slug);
  return (
    <Link
      to={`/category/${slug}`}
      className={`inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-800 transition hover:bg-sky-200 ${className}`}
    >
      {cat?.name ?? slug}
    </Link>
  );
}
