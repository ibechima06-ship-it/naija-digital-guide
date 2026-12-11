import { useSeo } from '@/lib/seo';

export default function Legal({ page }: { page: 'privacy' | 'terms' }) {
  const isPrivacy = page === 'privacy';
  useSeo({
    title: isPrivacy ? 'Privacy Policy' : 'Terms of Use',
    description: isPrivacy
      ? 'How Naija Digital Guide collects, uses and protects your information.'
      : 'The terms that govern your use of Naija Digital Guide.',
  });

  return (
    <div>
      <section className="bg-navy-950 py-14">
        <div className="container-site max-w-3xl">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Last updated: December 2026
          </p>
        </div>
      </section>

      <div className="container-site max-w-3xl flex flex-col gap-4 py-12 text-base leading-relaxed text-slate-700">
        {isPrivacy ? (
          <>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Information we collect
            </h2>
            <p>
              When you subscribe to our newsletter we store the email address
              you provide. When you contact us through the contact form we
              store your name, email address, subject and message. We do not
              collect payment information and we do not sell your personal
              data.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              How we use information
            </h2>
            <p>
              We use your email address to send the newsletter you requested,
              and your contact details only to respond to your message. You
              can unsubscribe at any time using the link in every email.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Advertising
            </h2>
            <p>
              This website is preparing for advertising and affiliate
              partnerships but does not currently display advertisements. If
              advertising or analytics providers are added in the future,
              this policy will be updated to describe the data they collect.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Cookies
            </h2>
            <p>
              The website uses only the minimal technical storage required to
              function. If tracking cookies are introduced, they will be
              disclosed here and be subject to your consent.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Contact
            </h2>
            <p>
              For any privacy question, email us at{' '}
              <a
                className="text-sky-700 hover:underline"
                href="mailto:hello@naijadigitalguide.com"
              >
                hello@naijadigitalguide.com
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Acceptance
            </h2>
            <p>
              By using Naija Digital Guide you agree to these terms. If you
              do not agree, please stop using the website.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Educational content
            </h2>
            <p>
              All content is provided for general information and education.
              We distinguish verified opportunities from unverified claims
              and never promise guaranteed income. Nothing on this website
              is financial, legal or professional advice.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Acceptable use
            </h2>
            <p>
              You agree not to misuse the website, attempt to breach its
              security, scrape content in bulk, or republish our articles
              without permission. Personal, non-commercial sharing with
              attribution is welcome.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Third-party links
            </h2>
            <p>
              Articles may link to external websites or tools. We are not
              responsible for the content, pricing or safety of third-party
              services. Always research a service before providing it with
              money or personal information.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Limitation of liability
            </h2>
            <p>
              The website is provided “as is”. To the fullest extent
              permitted by law, we are not liable for losses resulting from
              reliance on the content, including decisions about employment,
              earnings or purchases.
            </p>
            <h2 className="mt-4 text-2xl font-bold text-navy-900">
              Contact
            </h2>
            <p>
              Questions about these terms? Email{' '}
              <a
                className="text-sky-700 hover:underline"
                href="mailto:hello@naijadigitalguide.com"
              >
                hello@naijadigitalguide.com
              </a>
              .
            </p>
          </>
        )}
      </div>
    </div>
  );
}
