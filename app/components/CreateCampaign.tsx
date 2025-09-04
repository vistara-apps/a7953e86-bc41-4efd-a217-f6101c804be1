'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Wand2, Loader2 } from 'lucide-react';
import ImageUploader from './ui/ImageUploader';
import PlatformSelector from './ui/PlatformSelector';
import AIGeneratedAdPreview from './ui/AIGeneratedAdPreview';
import PostButton from './ui/PostButton';
import { SocialPlatform, AdVariation } from '../types';
import { generateAdCopy } from '../lib/openai';

interface CreateCampaignProps {
  credits: number;
  onCreditUsed: () => void;
}

export default function CreateCampaign({ credits, onCreditUsed }: CreateCampaignProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>([]);
  const [productDescription, setProductDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [generatedVariations, setGeneratedVariations] = useState<AdVariation[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageUpload = (file: File) => {
    const url = URL.createObjectURL(file);
    setUploadedImage(url);
  };

  const handlePlatformToggle = (platform: SocialPlatform) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleGenerateAds = async () => {
    if (!uploadedImage || selectedPlatforms.length === 0 || credits <= 0) return;

    setIsGenerating(true);
    
    try {
      const variations: AdVariation[] = [];
      const visualStyles = ['Minimalist', 'Bold & Colorful', 'Elegant', 'Playful', 'Professional'];

      for (let i = 0; i < Math.min(5, selectedPlatforms.length * 2); i++) {
        const platform = selectedPlatforms[i % selectedPlatforms.length];
        const style = visualStyles[i % visualStyles.length];
        
        // Generate ad copy using OpenAI
        const adCopy = await generateAdCopy(
          platform,
          productDescription || 'Amazing product',
          targetAudience || 'young adults'
        );

        const variation: AdVariation = {
          variationId: `var-${Date.now()}-${i}`,
          campaignId: `camp-${Date.now()}`,
          visualStyle: style,
          adCopy: {
            headline: adCopy.headline || `Transform Your Look with ${style} Style`,
            bodyText: adCopy.bodyText || 'Discover the difference with our premium products!'
          },
          socialPlatform: platform,
          performanceMetrics: {
            likes: Math.floor(Math.random() * 3000) + 500,
            comments: Math.floor(Math.random() * 200) + 20,
            shares: Math.floor(Math.random() * 300) + 50,
            views: Math.floor(Math.random() * 20000) + 5000,
            engagementRate: parseFloat((Math.random() * 8 + 8).toFixed(1))
          },
          imageUrl: uploadedImage
        };

        variations.push(variation);
      }

      setGeneratedVariations(variations);
      setCurrentStep(3);
      onCreditUsed();
    } catch (error) {
      console.error('Failed to generate ads:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePostVariation = async (variation: AdVariation) => {
    // Simulate posting to social media
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Posted variation:', variation);
  };

  const canProceedToStep2 = uploadedImage;
  const canGenerateAds = uploadedImage && selectedPlatforms.length > 0 && credits > 0;

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center gap-4 mb-8">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex items-center gap-2">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200
              ${currentStep >= step 
                ? 'bg-purple-500 text-white' 
                : 'bg-dark-border text-dark-muted'
              }
            `}>
              {step}
            </div>
            <span className={`text-sm ${currentStep >= step ? 'text-dark-text' : 'text-dark-muted'}`}>
              {step === 1 && 'Upload Image'}
              {step === 2 && 'Configure'}
              {step === 3 && 'Generate & Post'}
            </span>
            {step < 3 && <ArrowRight className="w-4 h-4 text-dark-muted" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gradient mb-2">Upload Your Product Image</h2>
              <p className="text-dark-muted">Start by uploading a high-quality image of your product</p>
            </div>

            <ImageUploader
              onImageUpload={handleImageUpload}
              uploadedImage={uploadedImage}
              onRemoveImage={() => setUploadedImage(null)}
            />

            {canProceedToStep2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <button
                  onClick={() => setCurrentStep(2)}
                  className="btn-primary"
                >
                  Continue to Configuration
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gradient mb-2">Configure Your Campaign</h2>
              <p className="text-dark-muted">Select platforms and provide details for better AI generation</p>
            </div>

            <PlatformSelector
              selectedPlatforms={selectedPlatforms}
              onPlatformToggle={handlePlatformToggle}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6">
                <label className="block text-sm font-medium text-dark-text mb-3">
                  Product Description (Optional)
                </label>
                <textarea
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  placeholder="Describe your product briefly..."
                  className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:border-purple-500 resize-none"
                  rows={3}
                />
              </div>

              <div className="card p-6">
                <label className="block text-sm font-medium text-dark-text mb-3">
                  Target Audience (Optional)
                </label>
                <textarea
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="Who is your target audience?"
                  className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text placeholder-dark-muted focus:outline-none focus:border-purple-500 resize-none"
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="btn-secondary"
              >
                Back
              </button>
              
              <button
                onClick={handleGenerateAds}
                disabled={!canGenerateAds || isGenerating}
                className={`btn-primary flex items-center gap-2 ${!canGenerateAds || isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating Ads...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Generate Ads ({credits} credits)
                  </>
                )}
              </button>
            </div>

            {credits <= 0 && (
              <div className="card p-4 bg-red-500/10 border-red-500/20">
                <p className="text-red-400 text-center">
                  You don't have enough credits to generate ads. Please purchase more credits to continue.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gradient mb-2">Your AI-Generated Ads</h2>
              <p className="text-dark-muted">Review and post your ad variations to test accounts</p>
            </div>

            <AIGeneratedAdPreview
              variations={generatedVariations}
              onPostVariation={handlePostVariation}
            />

            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="btn-secondary"
              >
                Back to Configuration
              </button>
              
              <button
                onClick={() => {
                  setCurrentStep(1);
                  setUploadedImage(null);
                  setSelectedPlatforms([]);
                  setProductDescription('');
                  setTargetAudience('');
                  setGeneratedVariations([]);
                }}
                className="btn-primary"
              >
                Create New Campaign
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
