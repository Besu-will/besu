import { supabase, isSupabaseConfigured } from './supabase';
import type { Campaign, Platform, Submission } from '../types/database';

interface DbCampaignRow {
  id: string;
  title: string;
  brand_name: string;
  category: string;
  description: string;
  format: Campaign['format'];
  payout_model: Campaign['payout_model'];
  cpm_cents: number;
  min_payout_cents: number;
  max_payout_cents: number;
  budget_cents: number;
  spent_cents: number;
  platforms: Platform[];
  visibility: Campaign['visibility'];
  status: Campaign['status'];
  rules: string | null;
  participants_count: number;
  total_views: number;
  created_at: string;
}

function mapCampaignRow(row: DbCampaignRow): Campaign {
  return {
    id: row.id,
    title: row.title,
    brand_name: row.brand_name,
    verified: true,
    category: row.category,
    description: row.description,
    format: row.format,
    payout_model: row.payout_model,
    cpm_cents: row.cpm_cents,
    min_payout_cents: row.min_payout_cents,
    max_payout_cents: row.max_payout_cents,
    budget_cents: Number(row.budget_cents),
    spent_cents: Number(row.spent_cents),
    platforms: row.platforms || ['tiktok', 'instagram', 'youtube'],
    visibility: row.visibility,
    status: row.status,
    rules: row.rules || '',
    participants_count: row.participants_count,
    total_views: Number(row.total_views),
    created_at: row.created_at,
  };
}

export async function fetchPublicCampaigns(): Promise<Campaign[] | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase
    .from('campaigns')
    .select('*')
    .eq('visibility', 'public')
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) return null;
  return (data as DbCampaignRow[]).map(mapCampaignRow);
}

export async function createPublicCampaign(
  c: Campaign
): Promise<{ campaign: Campaign; persisted: boolean }> {
  if (!isSupabaseConfigured || !supabase) {
    return { campaign: c, persisted: false };
  }

  const { data, error } = await supabase
    .from('campaigns')
    .insert({
      title: c.title,
      brand_name: c.brand_name,
      category: c.category,
      description: c.description,
      format: c.format,
      payout_model: c.payout_model,
      cpm_cents: c.cpm_cents,
      min_payout_cents: c.min_payout_cents,
      max_payout_cents: c.max_payout_cents,
      budget_cents: c.budget_cents,
      spent_cents: c.spent_cents,
      platforms: c.platforms,
      visibility: c.visibility,
      status: c.status,
      rules: c.rules,
      participants_count: c.participants_count,
      total_views: c.total_views,
    })
    .select('*')
    .single();

  if (error || !data) {
    return { campaign: c, persisted: false };
  }

  return { campaign: mapCampaignRow(data as DbCampaignRow), persisted: true };
}

export function saveLocalState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export type { Submission };
