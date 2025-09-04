export interface User {
  userId: string;
  farcasterId?: string;
  linkedSocialAccounts: string[];
  credits: number;
}

export interface AdVariation {
  variationId: string;
  campaignId: string;
  visualStyle: string;
  adCopy: {
    headline: string;
    bodyText: string;
  };
  socialPlatform: 'tiktok' | 'instagram';
  postUrl?: string;
  performanceMetrics: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
    engagementRate: number;
  };
  imageUrl?: string;
}

export interface AdCampaign {
  campaignId: string;
  userId: string;
  productImage: string;
  generatedVariations: AdVariation[];
  createdAt: Date;
  status: 'draft' | 'generating' | 'ready' | 'posted' | 'completed';
}

export type SocialPlatform = 'tiktok' | 'instagram';

export interface GenerationRequest {
  productImage: string;
  targetPlatforms: SocialPlatform[];
  productDescription?: string;
  targetAudience?: string;
}
