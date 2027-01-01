export type UserRole = 'brand' | 'agency' | 'creator';
export type ContentFormat = 'clipping' | 'sound' | 'slideshow' | 'logo' | 'ugc';
export type PayoutModel = 'cpm' | 'per_post' | 'retainer' | 'prize_pool';
export type Platform = 'tiktok' | 'instagram' | 'youtube';

export interface Campaign {
  id: string;
  title: string;
  brand_name: string;
  verified?: boolean;
  category: string;
  description: string;
  format: ContentFormat;
  payout_model: PayoutModel;
  cpm_cents: number;
  min_payout_cents: number;
  max_payout_cents: number;
  budget_cents: number;
  spent_cents: number;
  platforms: Platform[];
  visibility: 'public' | 'application' | 'private';
  status: 'active' | 'paused' | 'completed';
  rules: string;
  participants_count: number;
  total_views: number;
  created_at: string;
}

export interface Submission {
  id: string;
  campaign_id: string;
  campaign_title: string;
  creator_handle: string;
  platform: Platform;
  video_url: string;
  views_count: number;
  bot_score: number;
  status: 'pending' | 'approved' | 'rejected';
  payout_cents: number;
  reviewer_note?: string;
  created_at: string;
}
