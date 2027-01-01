import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  FileText,
  Globe,
  Lock,
  Send,
  Trophy,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatCompactNumber, formatCurrency } from '../data/mockData';
import type { Campaign, Platform, Submission } from '../types/database';

interface CampaignDetailPageProps {
  campaigns: Campaign[];
  onSubmitClip: (
    sub: Omit<Submission, 'id' | 'created_at' | 'status' | 'bot_score' | 'payout_cents'>
  ) => void;
}

const PLATFORM_NAMES: Record<Platform, string> = {
  tiktok: 'TikTok',
  instagram: 'Instagram Reels',
  youtube: 'YouTube Shorts',
};

const TOP_CLIPPERS = [
  { rank: 1, handle: '@clipcraft_hq', views: '1.2M', earned: '$1,800' },
  { rank: 2, handle: '@alexclips', views: '842K', earned: '$1,263' },
  { rank: 3, handle: '@maya.edits', views: '519K', earned: '$778' },
];

export function CampaignDetailPage({
  campaigns,
  onSubmitClip,
}: CampaignDetailPageProps) {
  const { id } = useParams();
  const campaign = campaigns.find((c) => c.id === id);

  const [joined, setJoined] = useState(false);
  const [platform, setPlatform] = useState<Platform>('tiktok');
  const [videoUrl, setVideoUrl] = useState('');
  const [handle, setHandle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!campaign) {
    return (
      <div className="min-h-screen bg-[#09090B] text-white">
        <Navbar dark />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold">Campaign not found</h1>
          <Link to="/discover" className="mt-4 inline-block text-sm text-[#D4AF77]">
            ← Back to Discover
          </Link>
        </div>
      </div>
    );
  }

  const pct = Math.min(
    100,
    Math.round((campaign.spent_cents / Math.max(1, campaign.budget_cents)) * 100)
  );
  const remaining = Math.max(0, campaign.budget_cents - campaign.spent_cents);

  const handleClipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl.trim() || !handle.trim()) return;
    onSubmitClip({
      campaign_id: campaign.id,
      campaign_title: campaign.title,
      creator_handle: handle.startsWith('@') ? handle.trim() : `@${handle.trim()}`,
      platform,
      video_url: videoUrl.trim(),
      views_count: 12500,
    });
    setVideoUrl('');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar dark />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link
          to="/discover"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All campaigns
        </Link>

        {/* Hero Card */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85">
              {campaign.brand_name}
              {campaign.verified && <BadgeCheck className="h-4 w-4 text-[#D4AF77]" />}
              <span className="ml-2 rounded-full bg-white/8 px-2.5 py-0.5 text-xs text-white/65">
                {campaign.category}
              </span>
            </span>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              Accepting clips
            </span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-bold sm:text-4xl">
            {campaign.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/70">
            {campaign.description}
          </p>

          {/* Budget Progress Card */}
          <div className="mt-6 rounded-xl border border-white/10 bg-black/30 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-display text-lg font-bold tabular-nums">
                {formatCurrency(campaign.spent_cents)}{' '}
                <span className="text-sm font-normal text-white/50">
                  / {formatCurrency(campaign.budget_cents)}
                </span>
              </div>
              <span className="text-xs text-[#4ADE80]">
                {formatCurrency(remaining)} still up for grabs
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#22C55E]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-5 text-xs text-white/55">
              <span>
                {campaign.participants_count} active{' '}
                {campaign.participants_count === 1 ? 'creator' : 'creators'}
              </span>
              <span>{formatCompactNumber(campaign.total_views)} total views</span>
              <span className="capitalize">
                {campaign.payout_model.replace('_', ' ')} model
              </span>
            </div>
          </div>
        </div>

        {/* Per-Platform Payout Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {campaign.platforms.map((p) => (
            <div
              key={p}
              className="rounded-2xl border border-white/10 bg-[#111114] p-5"
            >
              <div className="text-xs font-semibold text-white/60">
                {PLATFORM_NAMES[p]}
              </div>
              <div className="font-display mt-2 text-2xl font-bold text-[#4ADE80]">
                {campaign.payout_model === 'cpm' ||
                campaign.payout_model === 'prize_pool'
                  ? `${formatCurrency(campaign.cpm_cents)}`
                  : `${formatCurrency(campaign.min_payout_cents)}`}
                <span className="ml-1 text-xs font-normal text-white/50">
                  {campaign.payout_model === 'cpm' ||
                  campaign.payout_model === 'prize_pool'
                    ? '/ 1K views'
                    : '/ post'}
                </span>
              </div>
              <div className="mt-3 flex justify-between border-t border-white/10 pt-3 text-xs text-white/55">
                <span>Min: {formatCurrency(campaign.min_payout_cents)}</span>
                <span>Max: {formatCurrency(campaign.max_payout_cents)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pay by Viewer Country */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-5">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Globe className="h-4 w-4 text-[#D4AF77]" /> Pay by Viewer Country
          </div>
          <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
            <div className="rounded-xl bg-black/30 p-3">
              <div className="text-white/60">Tier 1 (US, CA, UK, AU)</div>
              <div className="mt-1 font-semibold text-[#4ADE80]">
                100% of listed rate
              </div>
            </div>
            <div className="rounded-xl bg-black/30 p-3">
              <div className="text-white/60">Tier 2 (EU &amp; LatAm)</div>
              <div className="mt-1 font-semibold text-white">60% of listed rate</div>
            </div>
            <div className="rounded-xl bg-black/30 p-3">
              <div className="text-white/60">Other regions</div>
              <div className="mt-1 font-semibold text-white/50">Not eligible</div>
            </div>
          </div>
        </div>

        {/* Two-Tier Gated Section */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <FileText className="h-4 w-4 text-[#D4AF77]" /> Reference Materials
              </span>
              <span className="text-xs text-white/50">3 files</span>
            </div>
            {!joined ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-black/30 p-4 text-xs text-white/55">
                <Lock className="h-4 w-4" /> Visible once you join
              </div>
            ) : (
              <ul className="mt-3 space-y-2 text-xs text-white/80">
                <li className="rounded-lg bg-black/30 px-3 py-2">
                  • Brand Kit &amp; Logo Overlay (PNG/SVG)
                </li>
                <li className="rounded-lg bg-black/30 px-3 py-2">
                  • Raw 4K Source Clips Folder
                </li>
                <li className="rounded-lg bg-black/30 px-3 py-2">
                  • Approved Hook Templates (PDF)
                </li>
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <Trophy className="h-4 w-4 text-amber-400" /> Top Clippers
              </span>
              <span className="text-xs text-white/50">
                {campaign.participants_count} earning
              </span>
            </div>
            {!joined ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-black/30 p-4 text-xs text-white/55">
                <Lock className="h-4 w-4" /> Join to reveal leaderboard
              </div>
            ) : (
              <div className="mt-3 space-y-2 text-xs">
                {TOP_CLIPPERS.map((c) => (
                  <div
                    key={c.handle}
                    className="flex items-center justify-between rounded-lg bg-black/30 px-3 py-2"
                  >
                    <span>
                      <strong className="text-amber-400">#{c.rank}</strong>{' '}
                      {c.handle}
                    </span>
                    <span className="text-white/60">
                      {c.views} • <strong className="text-[#4ADE80]">{c.earned}</strong>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Join / Submit Section */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-6">
          {!joined ? (
            <div className="text-center">
              <BarChart3 className="mx-auto h-6 w-6 text-[#D4AF77]" />
              <h2 className="font-display mt-2 text-xl font-bold">
                Ready to start clipping?
              </h2>
              <p className="mt-1 text-xs text-white/60">
                Join this campaign to unlock rules, reference assets, leaderboard,
                and clip submissions.
              </p>
              <button
                type="button"
                onClick={() => setJoined(true)}
                className="besu-pill-primary mt-5 px-7 py-2.5 text-sm"
              >
                Join Campaign
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-base font-bold">
                  Content Requirements
                </h2>
                <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-black/30 p-4 font-sans text-xs leading-relaxed text-white/75">
                  {campaign.rules}
                </pre>
              </div>

              <form
                onSubmit={handleClipSubmit}
                className="rounded-xl border border-[#D4AF77]/30 bg-[#D4AF77]/5 p-5"
              >
                <h2 className="font-display text-base font-bold">Submit a Clip</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as Platform)}
                    className="h-10 rounded-xl border border-white/10 bg-[#09090B] px-3 text-sm outline-none"
                  >
                    {campaign.platforms.map((p) => (
                      <option key={p} value={p}>
                        {PLATFORM_NAMES[p]}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@yourhandle"
                    className="h-10 rounded-xl border border-white/10 bg-[#09090B] px-3 text-sm outline-none"
                  />
                  <input
                    type="url"
                    required
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://tiktok.com/@..."
                    className="h-10 rounded-xl border border-white/10 bg-[#09090B] px-3 text-sm outline-none sm:col-span-3"
                  />
                </div>
                <button
                  type="submit"
                  className="besu-pill-primary mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-sm"
                >
                  <Send className="h-4 w-4" /> Submit for Review
                </button>
                {submitted && (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> Saved! Check it in your
                    Dashboard.
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </main>

      <Footer dark />
    </div>
  );
}
