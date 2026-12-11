import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, AlertTriangle } from 'lucide-react';
import { sendContactMessage } from '@/lib/supabase';
import { useSeo } from '@/lib/seo';

export default function Contact() {
  useSeo({
    title: 'Contact Us',
    description:
      'Get in touch with the Naija Digital Guide team - questions, corrections, feedback and partnership enquiries.',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.subject.trim() ||
      !form.message.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      setStatus('error');
      setFeedback('Please fill in every field with a valid email address.');
      return;
    }
    setStatus('loading');
    const result = await sendContactMessage({
      name: form.name.trim().slice(0, 120),
      email: form.email.trim().slice(0, 200),
      subject: form.subject.trim().slice(0, 200),
      message: form.message.trim().slice(0, 5000),
    });
    setStatus(result.ok ? 'done' : 'error');
    setFeedback(result.message);
    if (result.ok) setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <div>
      <section className="bg-navy-950 py-14">
        <div className="container-site max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Questions, corrections or feedback? We read every message.
          </p>
        </div>
      </section>

      <section className="container-site max-w-2xl py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-5">
            <Mail className="mt-0.5 h-5 w-5 text-sky-600" />
            <div>
              <h2 className="font-bold text-navy-900">Email</h2>
              <a
                href="mailto:hello@naijadigitalguide.com"
                className="text-sm text-sky-700 hover:underline"
              >
                hello@naijadigitalguide.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-5">
            <MessageSquare className="mt-0.5 h-5 w-5 text-sky-600" />
            <div>
              <h2 className="font-bold text-navy-900">Response time</h2>
              <p className="text-sm text-slate-600">
                We usually reply within 2 working days.
              </p>
            </div>
          </div>
        </div>

        {status === 'done' ? (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-8 text-center">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
            <p className="font-semibold text-green-800">{feedback}</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1 block text-sm font-semibold text-navy-900">
                  Name
                </label>
                <input
                  id="c-name"
                  className="input-field"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                  maxLength={120}
                />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1 block text-sm font-semibold text-navy-900">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  className="input-field"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  required
                  maxLength={200}
                />
              </div>
            </div>
            <div>
              <label htmlFor="c-subject" className="mb-1 block text-sm font-semibold text-navy-900">
                Subject
              </label>
              <input
                id="c-subject"
                className="input-field"
                value={form.subject}
                onChange={(e) => update('subject', e.target.value)}
                required
                maxLength={200}
              />
            </div>
            <div>
              <label htmlFor="c-message" className="mb-1 block text-sm font-semibold text-navy-900">
                Message
              </label>
              <textarea
                id="c-message"
                rows={6}
                className="input-field resize-y"
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                required
                maxLength={5000}
              />
            </div>
            {status === 'error' && (
              <p role="alert" className="flex items-center gap-2 text-sm font-medium text-red-700">
                <AlertTriangle className="h-4 w-4" /> {feedback}
              </p>
            )}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary self-start disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status === 'loading' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
