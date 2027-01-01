import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Eye,
  Search,
  Users,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatCompactNumber, formatCurrency } from '../data/mockData';
import type { Campaign, ContentFormat, Platform } from '../types/database';

interface DiscoverPageProps {
  campaigns: Campaign[];
}

const FORMATS: { value: 'all' | ContentFormat; label: string }[] = [
  { value: 'all', label: 'All Formats' },
  { value: 'clipping', label: 'Clipping' },
  { value: 'ugc', label: 'UGC' },
  { value: 'sound', label: 'Sound' },
  { value: 'slideshow', label: 'Slideshow' },
  { value: 'logo', label: 'Logo' },
];

const SORT_OPTIONS = [
  { value: 'trending', label: 'Trending' },
  { value: 'cpm', label: 'Highest CPM' },
  { value: 'newest', label: 'Newest' },
] as const;

const COVER_GRADIENTS: Record<ContentFormat, string> = {
  clipping: 'from-[#3D301C] via-[#1C160E] to-[#111114]',
  sound: 'from-violet-600/90 via-fuchsia-500/50 to-[#111114]',
  ugc: 'from-emerald-500/90 via-teal-500/50 to-[#111114]',
  slideshow: 'from-sky-500/90 via-blue-600/50 to-[#111114]',
  logo: 'from-amber-500/90 via-orange-500/50 to-[#111114]',
};

const PLATFORM_LABELS: Record<Platform, string> = {
  tiktok: 'TikTok',
  instagram: 'IG',
  youtube: 'YT',
};

function formatFormatLabel(f: ContentFormat): string {
  return f === 'ugc' ? 'UGC' : f.charAt(0).toUpperCase() + f.slice(1);
}

export function DiscoverPage({ campaigns }: DiscoverPageProps) {
  const [query, setQuery] = useState('');
  const [format, setFormat] = useState<'all' | ContentFormat>('all');
  const [sortBy, setSortBy] = useState<'trending' | 'cpm' | 'newest'>('trending');
  const [featuredIdx, setFeaturedIdx] = useState(0);

  const featuredCampaigns = campaigns.slice(0, Math.min(3, campaigns.length));
  const activeFeatured = featuredCampaigns[featuredIdx % Math.max(1, featuredCampaigns.length)];

  const filtered = useMemo(() => {
    const list = campaigns.filter((c) => {
      const matchesFormat = format === 'all' || c.format === format;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.brand_name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.format.toLowerCase().includes(q) ||
        c.platforms.some((p) => p.toLowerCase().includes(q) || PLATFORM_LABELS[p].toLowerCase().includes(q));
      return matchesFormat && matchesQuery;
    });

    if (sortBy === 'cpm') {
      return [...list].sort((a, b) => b.cpm_cents - a.cpm_cents);
    }
    if (sortBy === 'newest') {
      return [...list].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
    return [...list].sort((a, b) => b.total_views - a.total_views);
  }, [campaigns, format, query, sortBy]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#09090B] text-white">
      <Navbar dark />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Featured Campaign Hero Carousel */}
        {activeFeatured && (
          <div
            className={`relative mb-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${COVER_GRADIENTS[activeFeatured.format]} p-6 sm:p-8`}
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Featured Campaign • {formatFormatLabel(activeFeatured.format)}
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-4xl">
                  {activeFeatured.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs text-white/85 sm:text-sm">
                  {activeFeatured.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/campaigns/${activeFeatured.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#111114] hover:bg-white/90"
                  >
                    View Campaign <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="rounded-full bg-black/45 px-3 py-1.5 text-xs font-semibold text-[#4ADE80]">
                    {activeFeatured.payout_model === 'cpm' ||
                    activeFeatured.payout_model === 'prize_pool'
                      ? `${formatCurrency(activeFeatured.cpm_cents)} / 1K views`
                      : `${formatCurrency(activeFeatured.min_payout_cents)} / post`}
                  </span>
                </div>
              </div>

              {featuredCampaigns.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedIdx(
                        (i) =>
                          (i - 1 + featuredCampaigns.length) %
                          featuredCampaigns.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70"
                    aria-label="Previous featured campaign"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedIdx((i) => (i + 1) % featuredCampaigns.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70"
                    aria-label="Next featured campaign"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
              ECR Marketplace
            </span>
            <h1 className="font-display mt-1 text-3xl font-bold sm:text-4xl">
              Discover Active Campaigns
            </h1>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brands, categories..."
              className="h-10 w-full rounded-full border border-white/10 bg-[#111114] pr-4 pl-10 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#D4AF77]"
            />
          </div>
        </div>

        {/* Filter & Sort pills */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {FORMATS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFormat(f.value)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  format === f.value
                    ? 'bg-[#D4AF77] text-[#09090B]'
                    : 'bg-white/8 text-white/70 hover:bg-white/15'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-white/5 p-1">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSortBy(opt.value)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  sortBy === opt.value
                    ? 'bg-white text-[#111114]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#111114] p-12 text-center">
            <h3 className="font-display text-lg font-bold">No matching campaigns</h3>
            <p className="mt-1 text-xs text-white/60">
              Try a different keyword or clear your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFormat('all');
              }}
              className="mt-4 rounded-full bg-[#D4AF77] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B88E4F]"
            >
              Reset filters
            </button>
          </div>
        ) : (
        <div className="mt-8 grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const pct = Math.min(
              100,
              Math.round((c.spent_cents / Math.max(1, c.budget_cents)) * 100)
            );
            return (
              <Link
                key={c.id}
                to={`/campaigns/${c.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition-colors hover:border-[#D4AF77]/60"
              >
                {/* 16:9 Cover Banner */}
                <div
                  className={`relative aspect-video w-full bg-gradient-to-br ${COVER_GRADIENTS[c.format]} p-4`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {formatFormatLabel(c.format)}
                    </span>
                    <span className="rounded-full bg-[#22C55E]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80] backdrop-blur-sm">
                      {c.payout_model === 'cpm' || c.payout_model === 'prize_pool'
                        ? `${formatCurrency(c.cpm_cents)} / 1K`
                        : `${formatCurrency(c.min_payout_cents)} / post`}
                    </span>
                  </div>
                  <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between">
                    <span className="font-display text-lg font-bold text-white drop-shadow">
                      {c.brand_name}
                    </span>
                    <div className="flex gap-1">
                      {c.platforms.map((p) => (
                        <span
                          key={p}
                          className="rounded bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white/90"
                        >
                          {PLATFORM_LABELS[p]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-1 text-xs font-medium text-white/70">
                      <span>{c.brand_name}</span>
                      {c.verified && (
                        <BadgeCheck className="h-3.5 w-3.5 text-[#D4AF77]" />
                      )}
                      <span className="ml-auto text-white/45">{c.category}</span>
                    </div>

                    <h2 className="font-display mt-2 text-lg font-bold leading-snug group-hover:text-[#D4AF77]">
                      {c.title}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/60">
                      {c.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white tabular-nums">
                        {formatCurrency(c.spent_cents)}{' '}
                        <span className="font-normal text-white/50">
                          / {formatCurrency(c.budget_cents)}
                        </span>
                      </span>
                      <span className="text-white/50">{pct}% used</span>
                    </div>

                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#22C55E]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/55">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {c.participants_count}{' '}
                        {c.participants_count === 1 ? 'creator' : 'creators'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {formatCompactNumber(c.total_views)} views
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        )}
      </main>

      {/* Floating Bottom Search Bar */}
      <div className="pointer-events-none fixed right-0 bottom-5 left-0 z-30 hidden justify-center px-4 sm:flex">
        <div className="pointer-events-auto relative w-full max-w-md">
          <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Quick search campaigns (e.g. TikTok, SaaS, UGC)..."
            className="h-11 w-full rounded-full border border-white/15 bg-[#111114]/90 pr-4 pl-10 text-xs text-white shadow-2xl backdrop-blur-md outline-none focus:border-[#D4AF77]"
          />
        </div>
      </div>

      <Footer dark />
    </div>
  );
}
