import { Link } from 'react-router-dom';
import { Mail, MapPin, Twitter, Facebook, Instagram, Linkedin, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-300 text-lg font-black text-navy-950">
              N
            </span>
            <span className="text-base font-extrabold tracking-tight text-white">
              NAIJA DIGITAL GUIDE
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Learn Digital Skills. Discover AI. Find Real Opportunities. A
            trusted guide to technology and online opportunity for Nigerians
            and Africans.
          </p>
          <p className="mt-4 flex items-start gap-2 text-xs text-slate-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-300" />
            We highlight verified opportunities and never promise guaranteed
            income.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
            Categories
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="transition hover:text-white"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/about" className="transition hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="transition hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="transition hover:text-white">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link to="/admin" className="transition hover:text-white">
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
            Get in Touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sky-300" />
              <a
                href="mailto:hello@naijadigitalguide.com"
                className="transition hover:text-white"
              >
                hello@naijadigitalguide.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky-300" />
              Lagos, Nigeria
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Twitter, label: 'Twitter / X' },
              { icon: Facebook, label: 'Facebook' },
              { icon: Instagram, label: 'Instagram' },
              { icon: Linkedin, label: 'LinkedIn' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href={`https://www.${label.toLowerCase().replace(' / x', '')}.com/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-slate-300 transition hover:bg-sky-500 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Naija Digital Guide. All rights
            reserved.
          </p>
          <p>
            Educational content only. Nothing on this site is financial
            advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
