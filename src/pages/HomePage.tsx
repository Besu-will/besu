import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { brandConfig } from '../config/brand';

const FAQS = [
  {
    q: 'How does ECR pricing work?',
    a: `Zero subscriptions, setup fees, or seat fees. Brands only pay a ${brandConfig.economics.standardFeePercent}% platform fee (${brandConfig.economics.verifiedFeePercent}% for verified brands & agencies) on approved, delivered work.`,
  },
  {
    q: 'What content formats are supported?',
    a: 'ECR supports 5 core formats: Clipping, Sound usage, Slideshows, Logo placement, and original UGC across TikTok, Instagram Reels, and YouTube Shorts.',
  },
  {
    q: 'How are creators paid?',
    a: 'Choose from CPM (per 1,000 views), Per-Post flat fees, monthly Retainers, or Prize Pools. Payouts are released promptly after review.',
  },
  {
    q: 'How do you prevent fake or botted views?',
    a: 'Every submission is scored for bot-likelihood and engagement anomalies before approval, protecting both brands and legitimate creators.',
  },
];

export function HomePage() {
  const [email, setEmail] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const navigate = useNavigate();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/launch${email ? `?email=${encodeURIComponent(email)}` : ''}`);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F6] text-[#111114]">
      {/* Announcement bar */}
      <div className="bg-[#111114] px-4 py-2 text-center text-xs font-medium text-[#E8CFA4]">
        No subscriptions. Pay only for approved views &amp; deliverables.{' '}
        <Link
          to="/discover"
          className="ml-1 font-semibold text-white underline decoration-[#D4AF77] underline-offset-4 hover:text-[#E8CFA4]"
        >
          Explore campaigns →
        </Link>
      </div>

      <Navbar dark={false} />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-20 pb-20 sm:px-6 sm:pt-28">
        <div
          className="pointer-events-none absolute -top-10 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, #E8CFA4 0%, #D4AF77 45%, transparent 72%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#111114]/12 bg-white px-4 py-1.5 text-xs font-semibold text-[#111114] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#B88E4F]" />
            Private-Grade Campaign Infrastructure
          </span>

          <h1 className="animate-fade-up font-display mt-7 text-4xl leading-[0.98] font-bold text-[#111114] sm:text-6xl md:text-7xl">
            Powering campaigns for{' '}
            <span className="font-serif-luxury text-[#9A7336] text-[1.12em] font-normal">
              brands and creators.
            </span>
          </h1>

          <p className="animate-fade-up-delay mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#111114]/65 sm:text-lg">
            {brandConfig.description}
          </p>

          <form
            onSubmit={handleStart}
            className="animate-fade-up-delay mx-auto mt-9 flex max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              className="h-12 flex-1 rounded-full border border-[#111114]/15 bg-white px-5 text-sm text-[#111114] placeholder:text-[#111114]/40 outline-none shadow-xs transition-colors focus:border-[#111114]"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111114] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#27272D]"
            >
              Launch Campaign <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-[#111114]/55">
            <span>
              Min budget ${brandConfig.economics.minCampaignBudget.toLocaleString()}
            </span>
            <span className="text-[#B88E4F]">•</span>
            <span>{brandConfig.economics.standardFeePercent}% fee on approved work</span>
            <span className="text-[#B88E4F]">•</span>
            <span>Zero monthly retainers</span>
          </div>

          {/* Showcase Preview Frame (high-contrast dark product window on white canvas) */}
          <div className="animate-fade-up-delay mx-auto mt-14 max-w-4xl rounded-[26px] border border-[#111114]/12 bg-white p-2.5 shadow-[0_32px_80px_-24px_rgba(17,17,20,0.2)]">
            <div className="flex aspect-video items-center justify-center rounded-[18px] bg-gradient-to-br from-[#141418] via-[#0B0B0E] to-[#1A150E] p-6 text-left sm:p-10">
              <div className="grid w-full max-w-2xl items-center gap-8 sm:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF77]/30 bg-[#D4AF77]/10 px-3 py-1 text-[11px] font-semibold text-[#E8CFA4]">
                    <Play className="h-3 w-3 fill-current" /> Live Campaign Loop
                  </span>
                  <h3 className="font-display mt-4 text-2xl leading-tight font-bold text-white sm:text-3xl">
                    Brief to verified views—effortlessly.
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                    Brands fund once. Creators deliver across TikTok, IG Reels, and
                    YouTube Shorts. Payouts trigger on approval.
                  </p>
                </div>
                <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-xs text-white backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-white/55">Escrowed Budget</span>
                    <span className="font-semibold text-[#E8CFA4] tabular-nums">
                      $6,420 / $15,000
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[43%] rounded-full bg-gradient-to-r from-[#B88E4F] to-[#F3DFBE]" />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-white/55">Verified Views</span>
                    <span className="font-semibold tabular-nums">4.8M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/55">Avg. CPM</span>
                    <span className="font-semibold text-[#E8CFA4] tabular-nums">
                      $1.75 / 1K
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="border-y border-[#111114]/[0.08] bg-white py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 text-center sm:grid-cols-4 sm:px-6">
          {[
            { value: '5', label: 'Content Formats' },
            { value: '4', label: 'Payout Models' },
            { value: '90%+', label: 'Creator Payout Share' },
            { value: '$0', label: 'Monthly Subscription' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-bold text-[#111114] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-medium tracking-wide text-[#111114]/55 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Grid */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mb-12 max-w-xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#9A7336] uppercase">
            Built with craft
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#111114] sm:text-5xl">
            Everything required to run{' '}
            <span className="font-serif-luxury text-[#9A7336] font-normal">
              signature
            </span>{' '}
            campaigns.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#111114]/[0.08] bg-white p-8 shadow-xs transition-all hover:border-[#B88E4F]/50 hover:shadow-md">
            <TrendingUp className="h-6 w-6 text-[#9A7336]" />
            <h3 className="font-display mt-5 text-2xl font-bold text-[#111114]">
              4 Flexible Payout Models
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#111114]/65">
              Pay per 1,000 views (CPM), flat per-post fees, monthly retainers, or
              competitive prize pools—with min/max caps built in.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {[
                { name: 'CPM', rate: '$1.75 / 1K views' },
                { name: 'Per-Post', rate: '$50–$500 flat' },
                { name: 'Retainer', rate: 'Monthly cycle' },
                { name: 'Prize Pool', rate: 'Split by views' },
              ].map((m) => (
                <div
                  key={m.name}
                  className="rounded-xl border border-[#111114]/[0.07] bg-[#FAF9F6] p-3.5"
                >
                  <div className="text-xs font-semibold text-[#111114]">{m.name}</div>
                  <div className="mt-0.5 text-[11px] text-[#111114]/55">{m.rate}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-[#111114]/[0.08] bg-white p-8 shadow-xs transition-all hover:border-[#B88E4F]/50 hover:shadow-md">
            <ShieldCheck className="h-6 w-6 text-[#9A7336]" />
            <h3 className="font-display mt-5 text-2xl font-bold text-[#111114]">
              Human Review &amp; Bot Scoring
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#111114]/65">
              Every submitted TikTok, Reel, or Short is screened for bot-likelihood
              before funds are released from escrow.
            </p>
            <div className="mt-6 space-y-2.5 rounded-xl border border-[#111114]/[0.07] bg-[#FAF9F6] p-4 text-xs">
              <div className="flex items-center justify-between font-medium">
                <span className="text-[#111114]">@alexclips • TikTok</span>
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Bot Score: 2% (Verified)
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#111114]/[0.07] pt-2.5 text-[#111114]/60">
                <span>142.5K views</span>
                <span className="font-semibold text-[#111114] tabular-nums">
                  Est. $249.37
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-[22px] border border-[#111114]/[0.08] bg-white p-8 shadow-xs transition-all hover:border-[#B88E4F]/50 hover:shadow-md">
            <Users className="h-6 w-6 text-[#9A7336]" />
            <h3 className="font-display mt-5 text-2xl font-bold text-[#111114]">
              5 High-Converting Formats
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#111114]/65">
              Launch clipping, sound usage, slideshows, logo placement, or original
              UGC campaigns—publicly or invite-only.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Clipping', 'UGC', 'Sound Usage', 'Slideshows', 'Logo Placement'].map(
                (fmt) => (
                  <span
                    key={fmt}
                    className="rounded-full border border-[#111114]/10 bg-[#FAF9F6] px-3.5 py-1 text-xs font-medium text-[#111114]"
                  >
                    {fmt}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="rounded-[22px] bg-[#111114] p-8 text-white shadow-md">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4AF77] uppercase">
              For Creators
            </span>
            <h3 className="font-display mt-3 text-2xl font-bold">
              Browse curated campaigns &amp; start earning.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Join campaigns in one click, unlock brand assets, and track verified
              payouts from queued to received.
            </p>
            <Link
              to="/discover"
              className="besu-pill-primary mt-7 inline-flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              Open Marketplace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="font-display mb-10 text-center text-3xl font-bold text-[#111114] sm:text-4xl">
          Frequently Asked{' '}
          <span className="font-serif-luxury text-[#9A7336] font-normal">
            Questions
          </span>
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#111114]/10 bg-white px-6 py-4 shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between text-left text-sm font-semibold text-[#111114]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#9A7336] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-[#111114]/65">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Pre-Footer CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-[#111114] px-6 py-16 text-center text-white shadow-xl">
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full opacity-20 blur-[90px]"
            style={{ background: 'radial-gradient(circle, #D4AF77 0%, transparent 70%)' }}
          />
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold sm:text-5xl">
              Ready to build with{' '}
              <span className="font-serif-luxury text-gold-gradient font-normal">
                ECR?
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/65">
              Start in minutes with no subscriptions. Built for brands scaling reach
              and creators turning craft into revenue.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/launch" className="besu-pill-primary px-7 py-3 text-sm">
                Launch a Campaign
              </Link>
              <Link
                to="/discover"
                className="rounded-full border border-white/15 bg-white/[0.06] px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-[#D4AF77]/50 hover:bg-white/[0.1]"
              >
                Browse Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer dark={false} />
    </div>
  );
}
