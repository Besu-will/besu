import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CreatorsPage } from './pages/CreatorsPage';
import { AgenciesPage } from './pages/AgenciesPage';
import { PricingPage } from './pages/PricingPage';
import { LegalPage } from './pages/LegalPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { CampaignDetailPage } from './pages/CampaignDetailPage';
import { LaunchCampaignPage } from './pages/LaunchCampaignPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { ChatDrawer } from './components/ChatDrawer';
import { SEED_CAMPAIGNS, SEED_SUBMISSIONS } from './data/mockData';
import {
  createPublicCampaign,
  fetchPublicCampaigns,
  loadLocalState,
  saveLocalState,
} from './lib/api';
import type { Campaign, Submission } from './types/database';

const CAMPAIGNS_KEY = 'besu_campaigns_v1';
const SUBMISSIONS_KEY = 'besu_submissions_v1';

export function App() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() =>
    loadLocalState<Campaign[]>(CAMPAIGNS_KEY, SEED_CAMPAIGNS)
  );
  const [submissions, setSubmissions] = useState<Submission[]>(() =>
    loadLocalState<Submission[]>(SUBMISSIONS_KEY, SEED_SUBMISSIONS)
  );

  // Sync from Supabase if rows exist
  useEffect(() => {
    let active = true;
    fetchPublicCampaigns().then((rows) => {
      if (active && rows && rows.length > 0) {
        setCampaigns(rows);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist local state across page reloads
  useEffect(() => {
    saveLocalState(CAMPAIGNS_KEY, campaigns);
  }, [campaigns]);

  useEffect(() => {
    saveLocalState(SUBMISSIONS_KEY, submissions);
  }, [submissions]);

  const handleCreateCampaign = (c: Campaign) => {
    setCampaigns((prev) => [c, ...prev]);
    void createPublicCampaign(c).then(({ campaign, persisted }) => {
      if (persisted) {
        setCampaigns((prev) =>
          prev.map((item) => (item.id === c.id ? campaign : item))
        );
      }
    });
  };

  const handleSubmitClip = (
    sub: Omit<Submission, 'id' | 'created_at' | 'status' | 'bot_score' | 'payout_cents'>
  ) => {
    const newSub: Submission = {
      ...sub,
      id: `sub-${Date.now()}`,
      status: 'pending',
      bot_score: 2,
      payout_cents: Math.round((sub.views_count / 1000) * 150),
      created_at: new Date().toISOString(),
    };
    setSubmissions((prev) => [newSub, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: 'approved' | 'rejected') => {
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/creators" element={<CreatorsPage />} />
        <Route path="/agencies" element={<AgenciesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/discover" element={<DiscoverPage campaigns={campaigns} />} />
        <Route
          path="/campaigns/:id"
          element={
            <CampaignDetailPage
              campaigns={campaigns}
              onSubmitClip={handleSubmitClip}
            />
          }
        />
        <Route
          path="/launch"
          element={<LaunchCampaignPage onCreateCampaign={handleCreateCampaign} />}
        />
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              submissions={submissions}
              onUpdateStatus={handleUpdateStatus}
            />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="*"
          element={
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-4 text-center text-white">
              <h1 className="font-display text-5xl font-bold text-[#D4AF77]">404</h1>
              <p className="mt-2 text-sm text-white/70">
                We couldn&apos;t find that page.
              </p>
              <Link
                to="/"
                className="besu-pill-primary mt-6 px-6 py-2.5 text-sm"
              >
                Back to Home
              </Link>
            </div>
          }
        />
      </Routes>
      <ChatDrawer />
    </BrowserRouter>
  );
}

export default App;
