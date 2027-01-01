export const brandConfig = {
  name: 'ECR',
  tagline: 'Powering campaigns for brands and creators.',
  description:
    'The modern performance campaign platform where brands scale authentic short-form reach and creators turn views into real, verified payouts.',
  domain: 'ecr.app',
  supportEmail: 'hello@ecr.app',
  colors: {
    primary: '#D4AF77',
    primaryHover: '#E8CFA4',
    lightBg: '#09090B',
    lightInk: '#F5F5F7',
    charcoal: '#16161B',
    darkBg: '#09090B',
    darkSurface: '#111114',
    darkBorder: 'rgba(255, 255, 255, 0.08)',
  },
  economics: {
    standardFeePercent: 10,
    verifiedFeePercent: 8,
    minCampaignBudget: 1000,
    minWithdrawal: 10,
    zeroFeeThreshold: 5000,
  },
  socials: {
    x: 'https://x.com',
    tiktok: 'https://tiktok.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    discord: 'https://discord.com',
  },
} as const;
