import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  DollarSign,
  PlayCircle,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { brandConfig } from '../config/brand';

export function CreatorsPage() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar dark />

      <section className="mx-auto max-w-5xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF77]/15 px-3.5 py-1 text-xs font-semibold text-[#E8CFA4]">
          For Creators &amp; Clippers
        </span>
        <h1 className="font-display mt-5 text-4xl leading-[0.98] font-bold sm:text-6xl">
          Get paid for every view{' '}
          <span className="text-[#D4AF77]">your clips earn.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
          Browse verified brand campaigns, download ready-to-edit assets, post on
          TikTok, Instagram Reels, or YouTube Shorts, and keep 90%+ of every payout.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/discover"
            className="besu-pill-primary inline-flex h-12 items-center gap-2 px-6 text-sm"
          >
            Browse Campaigns <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex h-12 items-center rounded-full bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/15"
          >
            Create Creator Account
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-4 pb-16 sm:grid-cols-3 sm:px-6">
        {[
          {
            icon: PlayCircle,
            title: '1. Join & Grab Assets',
            desc: 'Pick a campaign that fits your niche. Unlock brand rules, clips, and audio tracks immediately.',
          },
          {
            icon: ShieldCheck,
            title: '2. Post & Submit Link',
            desc: 'Upload to TikTok, IG Reels, or YouTube Shorts. Paste your link for fast bot-checked verification.',
          },
          {
            icon: Wallet,
            title: '3. Automated Payouts',
            desc: `Track earnings from Queued → Arriving → Received. Withdraw once you hit $${brandConfig.economics.minWithdrawal}.`,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#111114] p-6"
            >
              <Icon className="h-6 w-6 text-[#D4AF77]" />
              <h2 className="font-display mt-4 text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                {item.desc}
              </p>
            </div>
          );
        })}
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <div className="grid gap-6 rounded-2xl border border-white/10 bg-[#111114] p-8 md:grid-cols-2 md:items-center">
          <div>
            <DollarSign className="h-6 w-6 text-[#4ADE80]" />
            <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
              Creator-first economics
            </h2>
            <p className="mt-2 text-sm text-white/65">
              No monthly fees, no pay-to-apply walls. Focus on retention and let
              approved views compound.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-white/80">
            {[
              'Keep 90% on standard CPM campaigns',
              `Keep 100% on per-post / retainer campaigns over $${brandConfig.economics.zeroFeeThreshold.toLocaleString()}`,
              `Low $${brandConfig.economics.minWithdrawal} minimum withdrawal threshold`,
              '4 payout models: CPM, Per-Post, Retainer, Prize Pool',
            ].map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer dark />
    </div>
  );
}
