import { Link } from 'react-router-dom';
import { BesuLogo } from './BesuLogo';
import { brandConfig } from '../config/brand';

interface FooterProps {
  dark?: boolean;
}

export function Footer({ dark = false }: FooterProps) {
  return (
    <footer
      className={`border-t py-14 ${
        dark
          ? 'border-white/[0.07] bg-[#09090B] text-white/60'
          : 'border-[#111114]/[0.08] bg-[#FAF9F6] text-[#111114]/65'
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <BesuLogo dark={dark} size="sm" />
          <p
            className={`mt-3 max-w-xs text-xs leading-relaxed ${
              dark ? 'text-white/50' : 'text-[#111114]/55'
            }`}
          >
            {brandConfig.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm font-medium">
          <Link to="/discover" className="transition-colors hover:text-[#9A7336]">
            Discover
          </Link>
          <Link to="/creators" className="transition-colors hover:text-[#9A7336]">
            For Creators
          </Link>
          <Link to="/agencies" className="transition-colors hover:text-[#9A7336]">
            For Agencies
          </Link>
          <Link to="/pricing" className="transition-colors hover:text-[#9A7336]">
            Pricing
          </Link>
          <Link to="/launch" className="transition-colors hover:text-[#9A7336]">
            Launch Campaign
          </Link>
          <Link to="/dashboard" className="transition-colors hover:text-[#9A7336]">
            Dashboard
          </Link>
        </div>
      </div>
      <div
        className={`mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t px-4 pt-6 text-xs sm:px-6 ${
          dark
            ? 'border-white/[0.07] text-white/40'
            : 'border-[#111114]/[0.08] text-[#111114]/45'
        }`}
      >
        <span>© 2027 {brandConfig.name}. All rights reserved.</span>
        <div className="flex gap-5">
          <Link to="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
