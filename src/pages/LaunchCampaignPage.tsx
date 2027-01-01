import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { brandConfig } from '../config/brand';
import type { Campaign, ContentFormat, PayoutModel, Platform } from '../types/database';

interface LaunchCampaignPageProps {
  onCreateCampaign: (c: Campaign) => void;
}

const ALL_PLATFORMS: { id: Platform; label: string }[] = [
  { id: 'tiktok', label: 'TikTok' },
  { id: 'instagram', label: 'Instagram Reels' },
  { id: 'youtube', label: 'YouTube Shorts' },
];

export function LaunchCampaignPage({ onCreateCampaign }: LaunchCampaignPageProps) {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [brandName, setBrandName] = useState('');
  const [category, setCategory] = useState('Tech & SaaS');
  const [format, setFormat] = useState<ContentFormat>('clipping');
  const [payoutModel, setPayoutModel] = useState<PayoutModel>('cpm');
  const [budgetDollars, setBudgetDollars] = useState(() => {
    const b = Number(params.get('budget'));
    return b >= 1000 ? b : 2500;
  });
  const [cpmDollars, setCpmDollars] = useState(() => {
    const c = Number(params.get('cpm'));
    return c >= 0.5 ? c : 1.5;
  });
  const [budgetError, setBudgetError] = useState('');
  const [platforms, setPlatforms] = useState<Platform[]>(['tiktok', 'instagram', 'youtube']);
  const [description, setDescription] = useState('');
  const [rules, setRules] = useState(
    '1. Hook viewers in the first 2 seconds.\n2. Keep vertical 9:16 format.\n3. No botted views.'
  );
  const [email, setEmail] = useState(params.get('email') || '');

  const togglePlatform = (p: Platform) => {
    setPlatforms((prev) =>
      prev.includes(p)
        ? prev.length > 1
          ? prev.filter((item) => item !== p)
          : prev
        : [...prev, p]
    );
  };

  const feePercent = brandConfig.economics.standardFeePercent;
  const feeAmount = Math.round((budgetDollars * feePercent) / 100);
  const creatorPool = Math.max(0, budgetDollars - feeAmount);
  const estViews = cpmDollars > 0 ? Math.round((creatorPool / cpmDollars) * 1000) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (budgetDollars < 1000) {
      setBudgetError('Minimum campaign budget is $1,000.');
      return;
    }
    setBudgetError('');
    const newCampaign: Campaign = {
      id: `cmp-${Date.now()}`,
      title: title.trim() || 'New ECR Campaign',
      brand_name: brandName.trim() || 'My Brand',
      verified: true,
      category,
      description:
        description.trim() ||
        'Create engaging short-form videos following our campaign brief.',
      format,
      payout_model: payoutModel,
      cpm_cents: Math.round(cpmDollars * 100),
      min_payout_cents: 1000,
      max_payout_cents: 250000,
      budget_cents: Math.round(budgetDollars * 100),
      spent_cents: 0,
      platforms,
      visibility: 'public',
      status: 'active',
      rules,
      participants_count: 1,
      total_views: 0,
      created_at: new Date().toISOString(),
    };
    onCreateCampaign(newCampaign);
    navigate(`/campaigns/${newCampaign.id}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111114]">
      <Navbar dark={false} />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7336]">
          Launch on ECR
        </span>
        <h1 className="font-display mt-1 text-3xl font-bold text-[#111114] sm:text-4xl">
          Create a New Campaign
        </h1>
        <p className="mt-2 text-sm text-[#111114]/65">
          Minimum budget $1,000. Only pay for approved, delivered work.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#111114]/10 bg-white p-6 shadow-xs sm:p-8 lg:col-span-2"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#111114]">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 px-3.5 text-sm outline-none focus:border-[#111114]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#111114]">
                  Brand / Agency Name
                </label>
                <input
                  type="text"
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="e.g. ECR Studio"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 px-3.5 text-sm outline-none focus:border-[#111114]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#111114]">
                Campaign Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Product Launch — Viral Short-Form Clips"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 px-3.5 text-sm outline-none focus:border-[#111114]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#111114]">
                Target Platforms
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {ALL_PLATFORMS.map((p) => {
                  const active = platforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePlatform(p.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#111114] bg-[#111114] text-white'
                          : 'border-[#111114]/15 bg-[#FAF9F6] text-[#111114]/70 hover:border-[#111114]/40'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="text-xs font-semibold text-[#111114]">Format</label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as ContentFormat)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 bg-white px-3 text-sm outline-none"
                >
                  <option value="clipping">Clipping</option>
                  <option value="ugc">Original UGC</option>
                  <option value="sound">Sound Usage</option>
                  <option value="slideshow">Slideshow</option>
                  <option value="logo">Logo Placement</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#111114]">
                  Payout Model
                </label>
                <select
                  value={payoutModel}
                  onChange={(e) => setPayoutModel(e.target.value as PayoutModel)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 bg-white px-3 text-sm outline-none"
                >
                  <option value="cpm">CPM (per 1K views)</option>
                  <option value="per_post">Per-Post</option>
                  <option value="retainer">Retainer</option>
                  <option value="prize_pool">Prize Pool</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#111114]">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 px-3 text-sm outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#111114]">
                  Total Budget (USD)
                </label>
                <input
                  type="number"
                  min={1000}
                  step={100}
                  value={budgetDollars}
                  onChange={(e) => {
                    setBudgetDollars(Number(e.target.value));
                    setBudgetError('');
                  }}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 px-3.5 text-sm outline-none focus:border-[#111114]"
                />
                {budgetError && (
                  <p className="mt-1 text-xs text-red-600">{budgetError}</p>
                )}
              </div>
              {(payoutModel === 'cpm' || payoutModel === 'prize_pool') && (
                <div>
                  <label className="text-xs font-semibold text-[#111114]">
                    CPM Rate (USD / 1K views)
                  </label>
                  <input
                    type="number"
                    min={0.5}
                    step={0.25}
                    value={cpmDollars}
                    onChange={(e) => setCpmDollars(Number(e.target.value))}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#111114]/15 px-3.5 text-sm outline-none focus:border-[#111114]"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-[#111114]">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what creators should highlight..."
                className="mt-1.5 w-full rounded-xl border border-[#111114]/15 p-3.5 text-sm outline-none focus:border-[#111114]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#111114]">
                Campaign Rules
              </label>
              <textarea
                rows={3}
                value={rules}
                onChange={(e) => setRules(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#111114]/15 p-3.5 text-sm outline-none focus:border-[#111114]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111114] text-sm font-semibold text-white shadow-md transition-all hover:bg-[#27272D]"
            >
              <CheckCircle2 className="h-4 w-4" /> Publish Campaign{' '}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <aside className="h-fit rounded-2xl bg-[#111114] p-6 text-white shadow-lg lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF77]">
              <Sparkles className="h-3.5 w-3.5" /> Live Campaign Estimate
            </div>
            <h2 className="font-display mt-2 text-xl font-bold">
              Budget &amp; Reach Summary
            </h2>

            <div className="mt-6 space-y-3 border-y border-white/10 py-4 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Total Budget</span>
                <span className="font-semibold tabular-nums">
                  ${budgetDollars.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">
                  Platform Fee ({feePercent}%)
                </span>
                <span className="tabular-nums text-white/80">
                  ${feeAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Creator Payout Pool</span>
                <span className="font-semibold tabular-nums text-[#4ADE80]">
                  ${creatorPool.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs text-white/55">Estimated Max Views</div>
              <div className="font-display mt-1 text-3xl font-bold text-[#E8CFA4] tabular-nums">
                {payoutModel === 'cpm'
                  ? estViews.toLocaleString()
                  : 'Custom'}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/55">
                Verified brands &amp; agencies qualify for the{' '}
                {brandConfig.economics.verifiedFeePercent}% reduced fee.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer dark={false} />
    </div>
  );
}
