import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { subscribeToNewsletter } from '@/lib/supabase';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    const result = await subscribeToNewsletter(email);
    setStatus(result.ok ? 'done' : 'error');
    setFeedback(result.message);
    if (result.ok) setEmail('');
  }

  return (
    <section className="bg-navy-900" aria-labelledby="newsletter-heading">
      <div className="container-site flex flex-col items-center gap-6 py-14 text-center">
        <div>
          <h2
            id="newsletter-heading"
            className="text-2xl font-extrabold text-white sm:text-3xl"
          >
            Get the week&apos;s best guides in your inbox
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            One short email each week with new AI tools, digital skills and
            carefully checked opportunities. No spam, unsubscribe anytime.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
          noValidate
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full flex-1 rounded-lg border border-navy-700 bg-navy-800 px-4 py-3 text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-6 py-3 font-semibold text-navy-950 transition hover:bg-sky-400 disabled:opacity-60"
          >
            {status === 'done' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
          </button>
        </form>
        {feedback && (
          <p
            role="status"
            className={`text-sm font-medium ${
              status === 'done' ? 'text-sky-300' : 'text-amber-300'
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
