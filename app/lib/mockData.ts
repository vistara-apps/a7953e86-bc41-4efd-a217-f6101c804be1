import { AdVariation, AdCampaign } from '../types';

export const mockAdVariations: AdVariation[] = [
  {
    variationId: '1',
    campaignId: 'camp-1',
    visualStyle: 'Minimalist',
    adCopy: {
      headline: 'Transform Your Look Today',
      bodyText: 'Premium skincare that delivers results. Limited time 30% off!'
    },
    socialPlatform: 'instagram',
    performanceMetrics: {
      likes: 1250,
      comments: 89,
      shares: 156,
      views: 12500,
      engagementRate: 12.4
    },
    imageUrl: '/api/placeholder/400/400'
  },
  {
    variationId: '2',
    campaignId: 'camp-1',
    visualStyle: 'Bold & Colorful',
    adCopy: {
      headline: 'Glow Up Time! ✨',
      bodyText: 'Your skin deserves the best. Join thousands who love our formula!'
    },
    socialPlatform: 'tiktok',
    performanceMetrics: {
      likes: 2100,
      comments: 145,
      shares: 234,
      views: 18750,
      engagementRate: 13.2
    },
    imageUrl: '/api/placeholder/400/400'
  },
  {
    variationId: '3',
    campaignId: 'camp-1',
    visualStyle: 'Elegant',
    adCopy: {
      headline: 'Luxury Skincare Made Simple',
      bodyText: 'Professional-grade results from home. Free shipping on orders $50+'
    },
    socialPlatform: 'instagram',
    performanceMetrics: {
      likes: 980,
      comments: 67,
      shares: 123,
      views: 9800,
      engagementRate: 11.8
    },
    imageUrl: '/api/placeholder/400/400'
  }
];

export const mockPerformanceData = [
  { date: '2024-01-01', impressions: 12500, clicks: 890, conversions: 45 },
  { date: '2024-01-02', impressions: 15200, clicks: 1240, conversions: 67 },
  { date: '2024-01-03', impressions: 18900, clicks: 1580, conversions: 89 },
  { date: '2024-01-04', impressions: 22100, clicks: 1890, conversions: 112 },
  { date: '2024-01-05', impressions: 25600, clicks: 2340, conversions: 134 },
  { date: '2024-01-06', impressions: 28900, clicks: 2680, conversions: 156 },
  { date: '2024-01-07', impressions: 32400, clicks: 3120, conversions: 189 }
];
