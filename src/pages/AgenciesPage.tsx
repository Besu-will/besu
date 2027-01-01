import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { brandConfig } from '../config/brand';

export function AgenciesPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111114]">
      <Navbar dark={false} />

      <section className="mx-auto max-w-5xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111114]/12 bg-white px-3.5 py-1 text-xs font-semibold text-[#111114] shadow-xs">
          For Agencies
        </span>
        <h1 className="font-display mt-5 text-4xl leading-[0.98] font-bold sm:text-6xl">
          Manage client campaigns{' '}
          <span className="font-serif-luxury text-[#9A7336] font-normal">
            at scale.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#111114]/65 sm:text-base">
          Run short-form clipping, UGC, and sound campaigns for multiple brand
          clients from one unified workspace—with verified {brandConfig.economics.verifiedFeePercent}%
          agency economics.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/launch"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#111114] px-6 text-sm font-semibold text-white shadow-md hover:bg-[#27272D]"
          >
            Launch Client Campaign <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex h-12 items-center rounded-full border border-[#111114]/15 bg-white px-6 text-sm font-semibold text-[#111114] hover:border-[#111114]/35"
          >
            Open Agency Console
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-4 pb-16 sm:grid-cols-3 sm:px-6">
        {[
          {
            icon: Layers,
            title: 'Multi-Brand Workspaces',
            desc: 'Organize briefs, escrowed budgets, and creator submissions separately for every client.',
          },
          {
            icon: Users,
            title: 'Role-Based Team Access',
            desc: 'Invite account managers and moderators to review clips without exposing billing controls.',
          },
          {
            icon: ShieldCheck,
            title: 'Verified Agency Fee',
            desc: `Qualify for our ${brandConfig.economics.verifiedFeePercent}% reduced platform fee and priority Discover placement.`,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#111114]/10 bg-white p-6 shadow-xs"
            >
              <Icon className="h-6 w-6 text-[#9A7336]" />
              <h2 className="font-display mt-4 text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#111114]/65">
                {item.desc}
              </p>
            </div>
          );
        })}
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <div className="grid gap-6 rounded-2xl bg-[#111114] p-8 text-white md:grid-cols-2 md:items-center">
          <div>
            <Building2 className="h-6 w-6 text-[#D4AF77]" />
            <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
              Built for high-volume agency teams
            </h2>
            <p className="mt-2 text-sm text-white/65">
              Zero seat fees, zero monthly retainers. Scale your client roster
              without adding software overhead.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-white/85">
            {[
              `${brandConfig.economics.verifiedFeePercent}% verified agency fee on approved work`,
              'Real-time bot-likelihood scoring on every clip',
              'CPM, Per-Post, Retainer, and Prize Pool support',
              'Dedicated Drafts & revision approval workflow',
            ].map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer dark={false} />
    </div>
  );
}
