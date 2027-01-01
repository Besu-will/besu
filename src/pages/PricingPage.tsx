import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { brandConfig } from '../config/brand';

export function PricingPage() {
  const [budget, setBudget] = useState(5000);
  const [cpm, setCpm] = useState(1.5);
  const [verified, setVerified] = useState(false);

  const feePct = verified
    ? brandConfig.economics.verifiedFeePercent
    : brandConfig.economics.standardFeePercent;
  const feeUsd = Math.round((budget * feePct) / 100);
  const creatorPool = budget - feeUsd;
  const estViews = cpm > 0 ? Math.round((creatorPool / cpm) * 1000) : 0;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111114]">
      <Navbar dark={false} />

      <section className="mx-auto max-w-5xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-20">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7336]">
          Simple, Performance-Only Pricing
        </span>
        <h1 className="font-display mt-2 text-4xl font-bold text-[#111114] sm:text-6xl">
          Zero subscriptions. Pay only for approved work.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-[#111114]/65 sm:text-base">
          No setup fees, no seat fees, no listing fees. Your budget funds real
          creator deliverables and verified views.
        </p>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-4 pb-16 md:grid-cols-3 sm:px-6">
        <div className="rounded-2xl border border-[#111114]/10 bg-white p-6 shadow-xs">
          <div className="text-xs font-semibold uppercase text-[#111114]/55">
            Standard Brand
          </div>
          <div className="font-display mt-2 text-4xl font-bold text-[#111114]">
            {brandConfig.economics.standardFeePercent}%
          </div>
          <div className="text-xs text-[#111114]/55">platform fee on approved work</div>
          <ul className="mt-6 space-y-2.5 text-xs text-[#111114]/80">
            {[
              `Min budget $${brandConfig.economics.minCampaignBudget.toLocaleString()}`,
              'All 5 formats & 4 payout models',
              'Bot-likelihood verification',
              'Full submission review console',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#9A7336]" /> {f}
              </li>
            ))}
          </ul>
          <Link
            to="/launch"
            className="mt-6 block w-full rounded-full bg-[#111114] py-2.5 text-center text-xs font-semibold text-white hover:bg-[#27272D]"
          >
            Launch Campaign
          </Link>
        </div>

        <div className="rounded-2xl border-2 border-[#D4AF77] bg-[#111114] p-6 text-white shadow-lg">
          <div className="text-xs font-semibold uppercase text-[#D4AF77]">
            Verified Brand / Agency
          </div>
          <div className="font-display mt-2 text-4xl font-bold">
            {brandConfig.economics.verifiedFeePercent}%
          </div>
          <div className="text-xs text-white/55">reduced platform fee</div>
          <ul className="mt-6 space-y-2.5 text-xs text-white/80">
            {[
              'Verified badge on marketplace',
              'Priority Discover placement',
              'Multi-brand workspace controls',
              'Dedicated campaign analytics',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" /> {f}
              </li>
            ))}
          </ul>
          <Link
            to="/launch"
            className="besu-pill-primary mt-6 block w-full py-2.5 text-center text-xs"
          >
            Apply as Verified
          </Link>
        </div>

        <div className="rounded-2xl border border-[#111114]/10 bg-white p-6 shadow-xs">
          <div className="text-xs font-semibold uppercase text-[#111114]/55">
            Creators &amp; Clippers
          </div>
          <div className="font-display mt-2 text-4xl font-bold text-[#111114]">
            $0
          </div>
          <div className="text-xs text-[#111114]/55">to join &amp; browse campaigns</div>
          <ul className="mt-6 space-y-2.5 text-xs text-[#111114]/80">
            {[
              'Keep 90% on standard campaigns',
              `Keep 100% on $${brandConfig.economics.zeroFeeThreshold.toLocaleString()}+ retainers`,
              `$${brandConfig.economics.minWithdrawal} minimum withdrawal`,
              'Real-time payout pipeline tracking',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#9A7336]" /> {f}
              </li>
            ))}
          </ul>
          <Link
            to="/discover"
            className="mt-6 block w-full rounded-full border border-[#111114]/15 bg-[#FAF9F6] py-2.5 text-center text-xs font-semibold text-[#111114] hover:bg-[#EFECE6]"
          >
            Start Earning
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-[#111114]/10 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#111114]">
              Interactive Budget &amp; Reach Calculator
            </h2>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#111114]">
              <input
                type="checkbox"
                checked={verified}
                onChange={(e) => setVerified(e.target.checked)}
                className="accent-[#111114]"
              />
              Verified rate ({brandConfig.economics.verifiedFeePercent}%)
            </label>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Campaign Budget</span>
                  <span>${budget.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="mt-2 w-full accent-[#111114]"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>CPM Rate (per 1K views)</span>
                  <span>${cpm.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={5}
                  step={0.25}
                  value={cpm}
                  onChange={(e) => setCpm(Number(e.target.value))}
                  className="mt-2 w-full accent-[#111114]"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#111114] p-5 text-white">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/60">Platform fee ({feePct}%)</span>
                  <span className="tabular-nums">${feeUsd.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Creator payout pool</span>
                  <span className="font-semibold text-[#4ADE80] tabular-nums">
                    ${creatorPool.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="text-xs text-white/60">Estimated Max Views</div>
                <div className="font-display mt-1 text-3xl font-bold text-[#E8CFA4] tabular-nums">
                  {estViews.toLocaleString()}
                </div>
              </div>
              <Link
                to={`/launch?budget=${budget}&cpm=${cpm}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline"
              >
                Launch with this budget <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer dark={false} />
    </div>
  );
}
