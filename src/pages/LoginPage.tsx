import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Mail } from 'lucide-react';
import { BesuLogo } from '../components/BesuLogo';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export function LoginPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const sendCode = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');
    setStatusMsg('');
    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error: authError } = await supabase.auth.signInWithOtp({
          email: email.trim(),
        });
        if (authError) {
          setError(authError.message);
          return;
        }
      }
      setStep('code');
      setStatusMsg(`We sent a 6-digit code to ${email.trim()}.`);
    } finally {
      setLoading(false);
    }
  };

  const verifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (code.trim().length < 6) {
      setError('Enter the 6-digit verification code.');
      return;
    }
    setLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { error: verifyError } = await supabase.auth.verifyOtp({
          email: email.trim(),
          token: code.trim(),
          type: 'email',
        });
        if (verifyError) {
          setError(verifyError.message);
          return;
        }
      }
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-4 text-white">
      <Link to="/" className="mb-8">
        <BesuLogo dark size="lg" />
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8">
        <h1 className="font-display text-2xl font-bold">Sign in to ECR</h1>
        <p className="mt-1 text-xs text-white/60">
          {step === 'email'
            ? 'Enter your email for a 6-digit login code.'
            : 'Enter the 6-digit code from your inbox.'}
        </p>

        {step === 'email' ? (
          <form onSubmit={sendCode} className="mt-6 space-y-3">
            <div className="relative">
              <Mail className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#09090B] pr-4 pl-10 text-sm text-white outline-none focus:border-[#D4AF77]"
              />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="besu-pill-primary h-11 w-full text-sm disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Send code'}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyCode} className="mt-6 space-y-3">
            {statusMsg && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300">
                {statusMsg}
              </div>
            )}
            <div className="relative">
              <KeyRound className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                placeholder="123456"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#09090B] pr-4 pl-10 text-sm tracking-[0.25em] text-white outline-none focus:border-[#D4AF77]"
              />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="besu-pill-primary h-11 w-full text-sm disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Verify & continue'}
            </button>
            <div className="flex items-center justify-between pt-2 text-xs text-white/60">
              <button
                type="button"
                onClick={() => {
                  setStep('email');
                  setCode('');
                  setError('');
                }}
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <ArrowLeft className="h-3 w-3" /> Change email
              </button>
              <button
                type="button"
                onClick={() => void sendCode()}
                disabled={loading}
                className="text-[#D4AF77] hover:underline"
              >
                Resend code
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
