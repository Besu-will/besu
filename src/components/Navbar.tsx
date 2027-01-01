import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, ChevronDown, Menu, PlaySquare, Sparkles, X } from 'lucide-react';
import { BesuLogo } from './BesuLogo';

interface NavbarProps {
  dark?: boolean;
}

const SOLUTIONS = [
  {
    title: 'For Creators',
    desc: 'Get paid to post',
    to: '/creators',
    icon: PlaySquare,
  },
  {
    title: 'For Brands',
    desc: 'Run creator campaigns at scale',
    to: '/',
    icon: Sparkles,
  },
  {
    title: 'For Agencies',
    desc: 'Manage campaigns for clients',
    to: '/agencies',
    icon: Building2,
  },
];

export function Navbar({ dark = false }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors ${
        dark
          ? 'border-white/[0.07] bg-[#09090B]/85 text-[#F5F5F7]'
          : 'border-[#111114]/[0.08] bg-[#FAF9F6]/90 text-[#111114]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center transition-opacity hover:opacity-85">
          <BesuLogo dark={dark} />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            to="/discover"
            className={`text-sm font-medium transition-colors ${
              pathname === '/discover'
                ? dark
                  ? 'text-[#E8CFA4]'
                  : 'text-[#9A7336]'
                : dark
                  ? 'text-white/65 hover:text-white'
                  : 'text-[#111114]/65 hover:text-[#111114]'
            }`}
          >
            Discover
          </Link>

          {/* Hover-expanding Solutions dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSolutionsOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                solutionsOpen
                  ? dark
                    ? 'bg-white/10 text-white'
                    : 'bg-[#111114]/[0.06] text-[#111114]'
                  : dark
                    ? 'text-white/65 hover:text-white'
                    : 'text-[#111114]/65 hover:text-[#111114]'
              }`}
            >
              Solutions
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  solutionsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute top-full left-0 pt-2">
                <div
                  className={`w-72 rounded-2xl border p-3 shadow-2xl ${
                    dark
                      ? 'border-white/12 bg-[#111114] text-white'
                      : 'border-[#111114]/10 bg-white text-[#111114]'
                  }`}
                >
                  <div
                    className={`px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-wider ${
                      dark ? 'text-white/45' : 'text-[#111114]/45'
                    }`}
                  >
                    By role
                  </div>
                  <div className="space-y-1">
                    {SOLUTIONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          to={item.to}
                          onClick={() => setSolutionsOpen(false)}
                          className={`flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors ${
                            dark ? 'hover:bg-white/[0.06]' : 'hover:bg-[#FAF9F6]'
                          }`}
                        >
                          <span
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                              dark
                                ? 'bg-white/10 text-[#D4AF77]'
                                : 'bg-[#FAF9F6] text-[#111114]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="text-sm font-semibold leading-tight">
                              {item.title}
                            </div>
                            <div
                              className={`text-xs ${
                                dark ? 'text-white/55' : 'text-[#111114]/55'
                              }`}
                            >
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/pricing"
            className={`text-sm font-medium transition-colors ${
              pathname === '/pricing'
                ? dark
                  ? 'text-[#E8CFA4]'
                  : 'text-[#9A7336]'
                : dark
                  ? 'text-white/65 hover:text-white'
                  : 'text-[#111114]/65 hover:text-[#111114]'
            }`}
          >
            Pricing
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
              dark
                ? 'border-white/10 bg-white/[0.04] text-white/90 hover:border-[#D4AF77]/40 hover:bg-white/[0.08]'
                : 'border-[#111114]/12 bg-white text-[#111114] hover:border-[#111114]/30'
            }`}
          >
            Sign in
          </Link>
          <Link
            to="/launch"
            className={
              dark
                ? 'besu-pill-primary px-5 py-2 text-sm'
                : 'rounded-full bg-[#111114] px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-[#27272D]'
            }
          >
            Launch Campaign
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`rounded-lg p-2 md:hidden ${
            dark ? 'text-white/80 hover:bg-white/5' : 'text-[#111114] hover:bg-black/5'
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

    {open && (
      <div
        className={`fixed inset-0 z-50 flex h-dvh w-screen flex-col justify-between overflow-y-auto px-6 py-5 md:hidden ${
          dark ? 'bg-[#09090B] text-white' : 'bg-[#FAF9F6] text-[#111114]'
        }`}
      >
          <div>
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={() => {
                  setOpen(false);
                  setMobileSolutionsOpen(false);
                }}
              >
                <BesuLogo size="sm" dark={dark} />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setMobileSolutionsOpen(false);
                }}
                className={`rounded-lg p-2 ${
                  dark ? 'text-white/80 hover:bg-white/5' : 'text-[#111114] hover:bg-black/5'
                }`}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="mt-12 flex flex-col space-y-6">
              <Link
                to="/discover"
                onClick={() => setOpen(false)}
                className="text-2xl font-semibold tracking-tight"
              >
                Discover
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileSolutionsOpen((v) => !v)}
                  className="inline-flex items-center gap-2 text-2xl font-semibold tracking-tight"
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      mobileSolutionsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSolutionsOpen && (
                  <div className="mt-4 space-y-2 pl-2">
                    {SOLUTIONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          to={item.to}
                          onClick={() => {
                            setOpen(false);
                            setMobileSolutionsOpen(false);
                          }}
                          className={`flex items-center gap-3.5 rounded-2xl px-3 py-3 transition-colors ${
                            dark ? 'hover:bg-white/5' : 'hover:bg-black/5'
                          }`}
                        >
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              dark
                                ? 'bg-white/10 text-[#D4AF77]'
                                : 'bg-white text-[#9A7336] shadow-xs'
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <div className="text-base font-semibold leading-tight">
                              {item.title}
                            </div>
                            <div
                              className={`text-sm ${
                                dark ? 'text-white/55' : 'text-[#111114]/55'
                              }`}
                            >
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                to="/pricing"
                onClick={() => setOpen(false)}
                className="text-2xl font-semibold tracking-tight"
              >
                Pricing
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-3 pb-2">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className={`w-full rounded-full py-3.5 text-center text-base font-semibold transition-colors ${
                dark
                  ? 'bg-white/10 text-white hover:bg-white/15'
                  : 'bg-[#111114]/[0.06] text-[#111114] hover:bg-[#111114]/10'
              }`}
            >
              Sign in
            </Link>
            <Link
              to="/launch"
              onClick={() => setOpen(false)}
              className={
                dark
                  ? 'besu-pill-primary w-full py-3.5 text-center text-base font-semibold'
                  : 'w-full rounded-full bg-[#111114] py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-[#27272D]'
              }
            >
              Launch Campaign →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
