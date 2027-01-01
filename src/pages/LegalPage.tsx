import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { brandConfig } from '../config/brand';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111114]">
      <Navbar dark={false} />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7336]">
          Legal
        </span>
        <h1 className="font-display mt-2 text-3xl font-bold text-[#111114] sm:text-4xl">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <p className="mt-2 text-xs text-[#111114]/55">
          Effective date: January 1, 2027 • {brandConfig.name}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#111114]/80">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-display text-lg font-bold text-[#111114]">
                  1. Information We Collect
                </h2>
                <p className="mt-2">
                  We collect account details (email address, display name, role),
                  campaign details, connected social handles, and submitted video
                  URLs necessary to operate the {brandConfig.name} marketplace.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#111114]">
                  2. How We Use Information
                </h2>
                <p className="mt-2">
                  Data is used strictly to authenticate users, display public
                  campaigns, verify video submissions for fraud/bot activity, and
                  calculate creator payouts.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#111114]">
                  3. Contact
                </h2>
                <p className="mt-2">
                  For privacy requests or data deletion, contact{' '}
                  <a
                    href={`mailto:${brandConfig.supportEmail}`}
                    className="text-[#9A7336] underline"
                  >
                    {brandConfig.supportEmail}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-display text-lg font-bold text-[#111114]">
                  1. Platform Role
                </h2>
                <p className="mt-2">
                  {brandConfig.name} connects brands and agencies with creators for
                  short-form video, clipping, sound usage, and UGC campaigns.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#111114]">
                  2. Submissions &amp; Verification
                </h2>
                <p className="mt-2">
                  Creators must submit authentic, original content following each
                  campaign’s rules. Botted views, engagement pods, or copyright
                  violations may result in rejection and account suspension.
                </p>
              </section>
              <section>
                <h2 className="font-display text-lg font-bold text-[#111114]">
                  3. Fees &amp; Payouts
                </h2>
                <p className="mt-2">
                  Standard platform fee is{' '}
                  {brandConfig.economics.standardFeePercent}% (
                  {brandConfig.economics.verifiedFeePercent}% for verified
                  brands/agencies) on approved work. Minimum creator withdrawal is $
                  {brandConfig.economics.minWithdrawal}.
                </p>
              </section>
            </>
          )}
        </div>
      </main>
      <Footer dark={false} />
    </div>
  );
}
