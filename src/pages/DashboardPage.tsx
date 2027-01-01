import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  BarChart3,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileVideo,
  Home,
  Inbox,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Wallet,
  X,
} from 'lucide-react';
import { BesuLogo } from '../components/BesuLogo';
import { loadLocalState, saveLocalState } from '../lib/api';
import { formatCompactNumber, formatCurrency } from '../data/mockData';
import type { Submission } from '../types/database';

interface DashboardPageProps {
  submissions: Submission[];
  onUpdateStatus: (id: string, status: 'approved' | 'rejected') => void;
}

type Tab = 'home' | 'analytics' | 'submissions' | 'drafts' | 'earnings' | 'settings';
type DraftStatus = 'needs_changes' | 'pending' | 'approved' | 'posted' | 'rejected';

interface DraftItem {
  id: string;
  title: string;
  campaign: string;
  status: DraftStatus;
  note: string;
  updatedAt: string;
}

const DRAFTS_KEY = 'besu_drafts_v1';

const SEED_DRAFTS: DraftItem[] = [
  {
    id: 'drf-1',
    title: 'NovaFlow AI Meeting Hook v2',
    campaign: 'AI Productivity App — Viral Short-Form Clips',
    status: 'needs_changes',
    note: 'Add bigger caption hook in the first 2 seconds.',
    updatedAt: 'Today',
  },
  {
    id: 'drf-2',
    title: 'FounderCast Contrarian Take Cut',
    campaign: 'Podcast Highlights — High-Retention Clips',
    status: 'pending',
    note: 'Awaiting brand review before publishing.',
    updatedAt: 'Yesterday',
  },
];

const DAILY_VIEWS = [
  { day: 'Mon', views: 42 },
  { day: 'Tue', views: 68 },
  { day: 'Wed', views: 54 },
  { day: 'Thu', views: 92 },
  { day: 'Fri', views: 118 },
  { day: 'Sat', views: 84 },
  { day: 'Sun', views: 136 },
];

export function DashboardPage({ submissions, onUpdateStatus }: DashboardPageProps) {
  const [role, setRole] = useState<'brand' | 'creator'>('brand');
  const [tab, setTab] = useState<Tab>('submissions');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'pending' | 'approved' | 'rejected'
  >('all');
  const [chartMode, setChartMode] = useState<'daily' | 'cumulative'>('daily');
  const [notifReviews, setNotifReviews] = useState(true);
  const [notifMessages, setNotifMessages] = useState(true);
  const [connectedTikTok, setConnectedTikTok] = useState(false);
  const [connectedIG, setConnectedIG] = useState(false);
  const [connectedYT, setConnectedYT] = useState(false);
  const [drafts, setDrafts] = useState<DraftItem[]>(() =>
    loadLocalState<DraftItem[]>(DRAFTS_KEY, SEED_DRAFTS)
  );
  const [draftFilter, setDraftFilter] = useState<'all' | DraftStatus>('all');
  const [newDraftTitle, setNewDraftTitle] = useState('');
  const [withdrawMsg, setWithdrawMsg] = useState('');

  const updateDraftStatus = (id: string, status: DraftStatus) => {
    const next = drafts.map((d) => (d.id === id ? { ...d, status } : d));
    setDrafts(next);
    saveLocalState(DRAFTS_KEY, next);
  };

  const addDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDraftTitle.trim()) return;
    const next: DraftItem[] = [
      {
        id: `drf-${Date.now()}`,
        title: newDraftTitle.trim(),
        campaign: 'General Draft',
        status: 'pending',
        note: 'Uploaded for pre-post review.',
        updatedAt: 'Just now',
      },
      ...drafts,
    ];
    setDrafts(next);
    saveLocalState(DRAFTS_KEY, next);
    setNewDraftTitle('');
  };

  const visibleDrafts =
    draftFilter === 'all'
      ? drafts
      : drafts.filter((d) => d.status === draftFilter);

  const pendingCount = submissions.filter((s) => s.status === 'pending').length;
  const approvedTotal = submissions
    .filter((s) => s.status === 'approved')
    .reduce((acc, s) => acc + s.payout_cents, 0);
  const pendingTotal = submissions
    .filter((s) => s.status === 'pending')
    .reduce((acc, s) => acc + s.payout_cents, 0);
  const totalViews = submissions.reduce((acc, s) => acc + s.views_count, 0);

  const visibleSubmissions =
    statusFilter === 'all'
      ? submissions
      : submissions.filter((s) => s.status === statusFilter);

  const chartData =
    chartMode === 'daily'
      ? DAILY_VIEWS
      : DAILY_VIEWS.reduce<{ day: string; views: number }[]>((acc, item) => {
          const prev = acc.length > 0 ? acc[acc.length - 1].views : 0;
          acc.push({ day: item.day, views: prev + item.views });
          return acc;
        }, []);
  const maxBar = Math.max(...chartData.map((d) => d.views));

  const checklist =
    role === 'brand'
      ? [
          'Create your ECR brand workspace',
          'Launch your first campaign',
          'Review creator clips & bot-likelihood scores',
          'Approve deliverables to trigger payouts',
        ]
      : [
          'Create your ECR creator account',
          'Connect TikTok, Instagram, or YouTube in Settings',
          'Join an active campaign in Discover',
          'Submit your first video link for review',
        ];

  const navBtn = (id: Tab, label: string, icon: React.ReactNode, badge?: number) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 font-medium transition-colors ${
        tab === id
          ? 'bg-white/10 text-white'
          : 'text-white/60 hover:bg-white/5 hover:text-white'
      }`}
    >
      <span className="inline-flex items-center gap-2.5">
        {icon}
        {label}
      </span>
      {badge && badge > 0 ? (
        <span className="rounded-full bg-[#D4AF77] px-2 py-0.5 text-[10px] font-bold text-white">
          {badge}
        </span>
      ) : null}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-[#09090B] text-white">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-white/10 bg-[#09090B] p-4 md:flex">
        <Link to="/" className="mb-5 px-2">
          <BesuLogo dark size="md" />
        </Link>

        <div className="space-y-1 text-sm">
          {navBtn('home', 'Home', <Home className="h-4 w-4" />)}
          <Link
            to="/discover"
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-white/60 hover:bg-white/5 hover:text-white"
          >
            <Compass className="h-4 w-4" /> Discover
          </Link>
          {navBtn('analytics', 'Analytics', <BarChart3 className="h-4 w-4" />)}
          {navBtn(
            'submissions',
            role === 'brand' ? 'Review Queue' : 'My Submissions',
            <Inbox className="h-4 w-4" />,
            pendingCount
          )}
          {navBtn('drafts', 'Drafts', <FileVideo className="h-4 w-4" />)}
          {navBtn(
            'earnings',
            role === 'brand' ? 'Billing & Escrow' : 'Earnings',
            <Wallet className="h-4 w-4" />
          )}
          {navBtn('settings', 'Settings', <Settings className="h-4 w-4" />)}
        </div>

        <div className="mt-auto space-y-2 border-t border-white/10 pt-3">
          <button
            type="button"
            onClick={() => {
              setRole(role === 'brand' ? 'creator' : 'brand');
              setWithdrawMsg('');
            }}
            className="flex w-full items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/10"
          >
            <span className="inline-flex items-center gap-2">
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#D4AF77]" />
              Switch to {role === 'brand' ? 'creator' : 'brand'}
            </span>
          </button>
          <Link
            to={role === 'brand' ? '/launch' : '/discover'}
            className="besu-pill-primary block w-full py-2 text-center text-xs"
          >
            {role === 'brand' ? '+ Launch Campaign' : 'Browse Campaigns'}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-6 pb-24 sm:px-8 md:py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:hidden">
          <Link to="/">
            <BesuLogo dark size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setRole(role === 'brand' ? 'creator' : 'brand')}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold"
          >
            <ArrowLeftRight className="h-3 w-3 text-[#D4AF77]" />
            {role === 'brand' ? 'Brand' : 'Creator'}
          </button>
        </div>

        {tab === 'home' && (
          <div className="max-w-4xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
              {role === 'brand' ? 'Brand Workspace' : 'Creator Workspace'}
            </span>
            <h1 className="font-display mt-1 text-3xl font-bold">
              Welcome back to ECR
            </h1>

            <div className="mt-6 grid gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
                <div className="text-xs text-white/50">Total Views</div>
                <div className="font-display mt-1 text-2xl font-bold">
                  {formatCompactNumber(totalViews)}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
                <div className="text-xs text-white/50">Submissions</div>
                <div className="font-display mt-1 text-2xl font-bold">
                  {submissions.length}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
                <div className="text-xs text-white/50">Pending</div>
                <div className="font-display mt-1 text-2xl font-bold text-amber-400">
                  {pendingCount}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
                <div className="text-xs text-white/50">
                  {role === 'brand' ? 'Approved Spend' : 'Balance'}
                </div>
                <div className="font-display mt-1 text-2xl font-bold text-[#4ADE80]">
                  {formatCurrency(approvedTotal)}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#111114] p-6">
              <h2 className="font-display text-lg font-bold">
                {role === 'brand' ? 'Brand Setup Checklist' : 'Creator Setup Checklist'}
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                {checklist.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        i === 0 ? 'text-[#4ADE80]' : 'text-white/30'
                      }`}
                    />
                    <span className={i === 0 ? 'text-white' : 'text-white/70'}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'analytics' && (
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
                  Performance Insights
                </span>
                <h1 className="font-display mt-1 text-3xl font-bold">Analytics</h1>
              </div>
              <div className="flex gap-1 rounded-full bg-white/5 p-1 text-xs">
                {(['daily', 'cumulative'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setChartMode(m)}
                    className={`rounded-full px-3.5 py-1.5 font-semibold capitalize ${
                      chartMode === m
                        ? 'bg-[#D4AF77] text-[#09090B]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-6">
              <div className="mb-4 text-xs text-white/55">
                Views (K) — Last 7 days ({chartMode})
              </div>
              <div className="flex h-56 items-end justify-between gap-3 pt-4">
                {chartData.map((d) => {
                  const pct = Math.max(8, Math.round((d.views / maxBar) * 100));
                  return (
                    <div
                      key={d.day}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <span className="text-[11px] font-semibold text-white/70 tabular-nums">
                        {d.views}K
                      </span>
                      <div className="flex h-40 w-full items-end">
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-[#D4AF77] to-[#B88E4F] transition-all"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-white/50">{d.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'submissions' && (
          <div className="max-w-5xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
                  {role === 'brand' ? 'Brand & Agency Console' : 'Creator Workspace'}
                </span>
                <h1 className="font-display mt-1 text-3xl font-bold">
                  {role === 'brand' ? 'Submission Review Queue' : 'Your Submissions'}
                </h1>
              </div>

              <div className="flex gap-3">
                <div className="rounded-xl border border-white/10 bg-[#111114] px-4 py-2.5">
                  <div className="text-xs text-white/50">Pending</div>
                  <div className="font-display text-xl font-bold">{pendingCount}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#111114] px-4 py-2.5">
                  <div className="text-xs text-white/50">
                    {role === 'brand' ? 'Approved Spend' : 'Approved Earned'}
                  </div>
                  <div className="font-display text-xl font-bold text-[#D4AF77]">
                    {formatCurrency(approvedTotal)}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {(['all', 'pending', 'approved', 'rejected'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                    statusFilter === st
                      ? 'bg-[#D4AF77] text-[#09090B]'
                      : 'bg-white/8 text-white/65 hover:bg-white/15'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {visibleSubmissions.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#111114] p-10 text-center text-xs text-white/55">
                  No submissions in this status yet.
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className="ml-2 text-[#D4AF77] underline"
                  >
                    Show all
                  </button>
                </div>
              ) : (
                visibleSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-white">
                        {sub.creator_handle}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 uppercase text-white/75">
                        {sub.platform}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium ${
                          sub.bot_score <= 5
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {sub.bot_score <= 5 ? (
                          <ShieldCheck className="h-3 w-3" />
                        ) : (
                          <ShieldAlert className="h-3 w-3" />
                        )}
                        Bot score: {sub.bot_score}%
                      </span>
                    </div>

                    <div className="mt-1.5 text-sm font-medium text-white/90">
                      {sub.campaign_title}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-white/55">
                      <span>{formatCompactNumber(sub.views_count)} views</span>
                      <span>Est. payout: {formatCurrency(sub.payout_cents)}</span>
                      <a
                        href={sub.video_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#D4AF77] hover:underline"
                      >
                        View clip <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {role === 'brand' && sub.status === 'pending' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(sub.id, 'approved')}
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
                        >
                          <Check className="h-3.5 w-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(sub.id, 'rejected')}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                        >
                          <X className="h-3.5 w-3.5" /> Reject
                        </button>
                      </>
                    ) : (
                      <span
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize ${
                          sub.status === 'approved'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : sub.status === 'pending'
                              ? 'bg-amber-500/15 text-amber-400'
                              : 'bg-red-500/15 text-red-400'
                        }`}
                      >
                        {sub.status}
                      </span>
                    )}
                  </div>
                </div>
              ))
              )}
            </div>
          </div>
        )}

        {tab === 'drafts' && (
          <div className="max-w-4xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
              Pre-Post Revision Workflow
            </span>
            <h1 className="font-display mt-1 text-3xl font-bold">Drafts</h1>

            <form onSubmit={addDraft} className="mt-5 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={newDraftTitle}
                onChange={(e) => setNewDraftTitle(e.target.value)}
                placeholder="Draft title or video link for review..."
                className="h-10 flex-1 rounded-full border border-white/10 bg-[#111114] px-4 text-sm text-white outline-none focus:border-[#D4AF77]"
              />
              <button type="submit" className="besu-pill-primary px-5 py-2 text-xs">
                + Upload Draft
              </button>
            </form>

            <div className="mt-5 flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'needs_changes', label: 'Needs changes' },
                  { id: 'pending', label: 'Pending' },
                  { id: 'approved', label: 'Approved' },
                  { id: 'posted', label: 'Posted' },
                  { id: 'rejected', label: 'Rejected' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDraftFilter(f.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    draftFilter === f.id
                      ? 'bg-[#D4AF77] text-[#09090B]'
                      : 'bg-white/8 text-white/65 hover:bg-white/15'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {visibleDrafts.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#111114] p-8 text-center text-xs text-white/50">
                  No drafts in this stage yet.
                </div>
              ) : (
                visibleDrafts.map((d) => (
                  <div
                    key={d.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{d.title}</div>
                      <div className="mt-0.5 text-xs text-white/55">
                        {d.campaign} • {d.updatedAt}
                      </div>
                      <div className="mt-1.5 text-xs text-white/75">{d.note}</div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {role === 'brand' &&
                        (d.status === 'pending' || d.status === 'needs_changes') && (
                          <>
                            <button
                              type="button"
                              onClick={() => updateDraftStatus(d.id, 'approved')}
                              className="rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-semibold text-white hover:bg-emerald-600"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateDraftStatus(d.id, 'needs_changes')
                              }
                              className="rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-semibold text-amber-300 hover:bg-amber-500/30"
                            >
                              Request changes
                            </button>
                          </>
                        )}
                      <span
                        className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${
                          d.status === 'needs_changes'
                            ? 'bg-amber-500/15 text-amber-400'
                            : d.status === 'approved' || d.status === 'posted'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : d.status === 'rejected'
                                ? 'bg-red-500/15 text-red-400'
                                : 'bg-white/10 text-white/75'
                        }`}
                      >
                        {d.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'earnings' && (
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
              {role === 'brand' ? 'Campaign Billing & Escrow' : 'Wallet & Payout Pipeline'}
            </span>
            <h1 className="font-display mt-1 text-3xl font-bold">
              {role === 'brand' ? 'Billing & Escrow' : 'Earnings'}
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111114] p-6">
              <div>
                <div className="text-xs text-white/50">
                  {role === 'brand' ? 'Total Approved Spend' : 'Available Balance'}
                </div>
                <div className="font-display mt-1 text-4xl font-bold tabular-nums text-[#4ADE80]">
                  {formatCurrency(approvedTotal)}
                </div>
                <p className="mt-1 text-xs text-white/55">
                  {role === 'brand'
                    ? 'Funds are only released when you approve creator submissions.'
                    : 'Minimum withdrawal: $10.00'}
                </p>
                {role === 'creator' && withdrawMsg && (
                  <p className="mt-2 text-xs text-amber-300">{withdrawMsg}</p>
                )}
              </div>
              {role === 'creator' && (
                <button
                  type="button"
                  disabled={approvedTotal < 1000}
                  onClick={() =>
                    setWithdrawMsg(
                      'Connect a payout provider (Stripe Connect / Wise / crypto) to process live withdrawals.'
                    )
                  }
                  className="besu-pill-primary px-6 py-2.5 text-xs disabled:opacity-50"
                >
                  Withdraw
                </button>
              )}
            </div>

            <div className="mt-6 space-y-3">
              {[
                {
                  stage: role === 'brand' ? 'Pending Approval' : 'Queued',
                  desc:
                    role === 'brand'
                      ? 'Estimated payout for clips waiting on review'
                      : 'Pending review & view verification',
                  amount: pendingTotal,
                  color: 'text-amber-400',
                },
                {
                  stage: role === 'brand' ? 'Scheduled Payouts' : 'Arriving',
                  desc: 'Approved and queued for settlement',
                  amount: 0,
                  color: 'text-sky-400',
                },
                {
                  stage: role === 'brand' ? 'Paid Out' : 'Received',
                  desc:
                    role === 'brand'
                      ? 'Released to creators for approved work'
                      : 'Paid out to your balance',
                  amount: approvedTotal,
                  color: 'text-[#4ADE80]',
                },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111114] p-5"
                >
                  <div>
                    <div className={`text-sm font-bold ${item.color}`}>
                      {item.stage}
                    </div>
                    <div className="text-xs text-white/55">{item.desc}</div>
                  </div>
                  <div className="font-display text-lg font-bold tabular-nums">
                    {formatCurrency(item.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="max-w-3xl space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF77]">
                Account Configuration
              </span>
              <h1 className="font-display mt-1 text-3xl font-bold">Settings</h1>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6">
              <h2 className="font-display text-base font-bold">
                Connected Social Accounts
              </h2>
              <p className="mt-1 text-xs text-white/55">
                Link your creator accounts to verify ownership before submitting clips.
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {[
                  {
                    name: 'TikTok',
                    connected: connectedTikTok,
                    toggle: () => setConnectedTikTok((v) => !v),
                  },
                  {
                    name: 'Instagram Reels',
                    connected: connectedIG,
                    toggle: () => setConnectedIG((v) => !v),
                  },
                  {
                    name: 'YouTube Shorts',
                    connected: connectedYT,
                    toggle: () => setConnectedYT((v) => !v),
                  },
                ].map((acc) => (
                  <div
                    key={acc.name}
                    className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3"
                  >
                    <span className="font-medium">{acc.name}</span>
                    <button
                      type="button"
                      onClick={acc.toggle}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                        acc.connected
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {acc.connected ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6">
              <h2 className="font-display text-base font-bold">Notifications</h2>
              <div className="mt-4 space-y-3 text-sm">
                <label className="flex cursor-pointer items-center justify-between">
                  <span className="text-white/80">Clip &amp; draft review updates</span>
                  <input
                    type="checkbox"
                    checked={notifReviews}
                    onChange={(e) => setNotifReviews(e.target.checked)}
                    className="accent-[#D4AF77]"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between">
                  <span className="text-white/80">Direct &amp; support messages</span>
                  <input
                    type="checkbox"
                    checked={notifMessages}
                    onChange={(e) => setNotifMessages(e.target.checked)}
                    className="accent-[#D4AF77]"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed right-0 bottom-0 left-0 z-40 flex items-center justify-around border-t border-white/10 bg-[#09090B]/95 px-2 py-2.5 backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => setTab('home')}
          className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
            tab === 'home' ? 'text-[#D4AF77]' : 'text-white/60'
          }`}
        >
          <Home className="h-4 w-4" /> Home
        </button>
        <button
          type="button"
          onClick={() => setTab('analytics')}
          className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
            tab === 'analytics' ? 'text-[#D4AF77]' : 'text-white/60'
          }`}
        >
          <BarChart3 className="h-4 w-4" /> Stats
        </button>
        <button
          type="button"
          onClick={() => setTab('submissions')}
          className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
            tab === 'submissions' ? 'text-[#D4AF77]' : 'text-white/60'
          }`}
        >
          <Inbox className="h-4 w-4" />
          {role === 'brand' ? 'Review' : 'Clips'}
        </button>
        <button
          type="button"
          onClick={() => setTab('earnings')}
          className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
            tab === 'earnings' ? 'text-[#D4AF77]' : 'text-white/60'
          }`}
        >
          <Wallet className="h-4 w-4" />
          {role === 'brand' ? 'Billing' : 'Earn'}
        </button>
        <button
          type="button"
          onClick={() => setTab('settings')}
          className={`flex flex-col items-center gap-1 text-[10px] font-medium ${
            tab === 'settings' ? 'text-[#D4AF77]' : 'text-white/60'
          }`}
        >
          <Settings className="h-4 w-4" /> Set
        </button>
      </nav>
    </div>
  );
}
