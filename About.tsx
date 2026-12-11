import { Link } from 'react-router-dom';
import { Target, ShieldCheck, Eye, HeartHandshake } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import Newsletter from '@/components/Newsletter';

export default function About() {
  useSeo({
    title: 'About Us',
    description:
      'Naija Digital Guide helps Nigerians and Africans learn digital skills, discover AI tools and find legitimate online opportunities.',
  });

  const values = [
    {
      icon: ShieldCheck,
      title: 'Honesty first',
      text: 'We clearly separate verified opportunities from unverified claims, and we never promise guaranteed income.',
    },
    {
      icon: Target,
      title: 'Practical over hype',
      text: 'Every guide is written to be actioned with everyday devices — including affordable Android phones.',
    },
    {
      icon: Eye,
      title: 'Beginner friendly',
      text: 'Plain language, step-by-step structure, no assumed knowledge.',
    },
    {
      icon: HeartHandshake,
      title: 'Built for Africa',
      text: 'Examples, costs and context chosen for Nigerian and African readers.',
    },
  ];

  return (
    <div>
      <section className="bg-navy-950 py-16">
        <div className="container-site max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            About Naija Digital Guide
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Learn Digital Skills. Discover AI. Find Real Opportunities. We
            exist to close the information gap — so that anyone with a
            smartphone and curiosity can participate in the digital economy
            safely.
          </p>
        </div>
      </section>

      <section className="container-site max-w-4xl py-14">
        <div className="flex flex-col gap-4 text-base leading-relaxed text-slate-700">
          <p>
            Naija Digital Guide started with a simple observation: the
            internet is full of exaggerated promises about making money
            online and using AI, while genuinely useful, honest guidance is
            hard to find. We publish carefully written guides across five
            areas — AI tools, online earning, digital skills, technology and
            student resources.
          </p>
          <p>
            Our editorial rule is straightforward. If we have not verified
            something, we say so. If an opportunity carries risk, we say
            that too. We do not sell courses that promise riches, and we do
            not publish paid posts disguised as independent reviews.
          </p>
          <h2 className="mt-4 text-2xl font-bold text-navy-900">
            Our editorial standards
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Original content, written by our editorial team.</li>
            <li>
              Every earning-related article carries explicit scam warnings
              and never guarantees results.
            </li>
            <li>
              Sponsored content, when it appears, will always be clearly
              labelled.
            </li>
            <li>
              Affiliate links, when used, are disclosed in the article and
              never change our rating.
            </li>
          </ul>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-bold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
          <h3 className="font-bold text-navy-900">Advertising note</h3>
          <p className="mt-2">
            This website is preparing for advertising and affiliate
            partnerships. No advertisements are currently displayed and no
            advertising approval has been granted yet. When ads or affiliate
            links appear, they will be clearly identified.
          </p>
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/contact"
            className="btn-primary"
          >
            Contact the team
          </Link>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
