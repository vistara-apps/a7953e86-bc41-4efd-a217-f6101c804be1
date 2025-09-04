'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share, Eye, ExternalLink, Copy } from 'lucide-react';
import { AdVariation } from '../../types';

interface AIGeneratedAdPreviewProps {
  variations: AdVariation[];
  onPostVariation?: (variation: AdVariation) => void;
  variant?: 'imageOnly' | 'imageAndCopy';
}

export default function AIGeneratedAdPreview({
  variations,
  onPostVariation,
  variant = 'imageAndCopy'
}: AIGeneratedAdPreviewProps) {
  const [selectedVariation, setSelectedVariation] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const currentVariation = variations[selectedVariation];

  const handleCopyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  if (!variations.length) {
    return (
      <div className="card p-8 text-center">
        <div className="animate-pulse">
          <div className="w-16 h-16 bg-dark-border rounded-full mx-auto mb-4"></div>
          <div className="h-4 bg-dark-border rounded w-48 mx-auto mb-2"></div>
          <div className="h-3 bg-dark-border rounded w-32 mx-auto"></div>
        </div>
        <p className="text-dark-muted mt-4">No ad variations generated yet</p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-text">Generated Ad Variations</h3>
        <div className="flex items-center gap-2">
          {variations.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedVariation(index)}
              className={`
                w-8 h-8 rounded-full text-sm font-medium transition-all duration-200
                ${index === selectedVariation 
                  ? 'bg-purple-500 text-white' 
                  : 'bg-dark-border text-dark-muted hover:bg-purple-400 hover:text-white'
                }
              `}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedVariation}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* Visual Preview */}
          <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg flex items-center justify-center relative overflow-hidden">
            {currentVariation.imageUrl ? (
              <img
                src={currentVariation.imageUrl}
                alt={`${currentVariation.visualStyle} variation`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center">
                <div className="text-4xl mb-2">🎨</div>
                <p className="font-semibold text-dark-text">{currentVariation.visualStyle}</p>
                <p className="text-sm text-dark-muted">Style Variation</p>
              </div>
            )}
          </div>

          {variant === 'imageAndCopy' && (
            <>
              {/* Ad Copy */}
              <div className="space-y-4">
                <div className="bg-dark-surface rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-dark-muted">Headline</label>
                    <button
                      onClick={() => handleCopyText(currentVariation.adCopy.headline, 'headline')}
                      className="p-1 hover:bg-dark-border rounded transition-colors"
                    >
                      {copiedId === 'headline' ? (
                        <span className="text-xs text-green-400">Copied!</span>
                      ) : (
                        <Copy className="w-4 h-4 text-dark-muted" />
                      )}
                    </button>
                  </div>
                  <p className="text-dark-text font-semibold">{currentVariation.adCopy.headline}</p>
                </div>

                <div className="bg-dark-surface rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-dark-muted">Body Text</label>
                    <button
                      onClick={() => handleCopyText(currentVariation.adCopy.bodyText, 'body')}
                      className="p-1 hover:bg-dark-border rounded transition-colors"
                    >
                      {copiedId === 'body' ? (
                        <span className="text-xs text-green-400">Copied!</span>
                      ) : (
                        <Copy className="w-4 h-4 text-dark-muted" />
                      )}
                    </button>
                  </div>
                  <p className="text-dark-text">{currentVariation.adCopy.bodyText}</p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-dark-surface rounded-lg p-4">
                <h4 className="font-medium text-dark-text mb-3 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Performance Preview
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-400">
                      {formatNumber(currentVariation.performanceMetrics.likes)}
                    </p>
                    <p className="text-xs text-dark-muted flex items-center justify-center gap-1">
                      <Heart className="w-3 h-3" />
                      Likes
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-400">
                      {formatNumber(currentVariation.performanceMetrics.comments)}
                    </p>
                    <p className="text-xs text-dark-muted flex items-center justify-center gap-1">
                      <MessageCircle className="w-3 h-3" />
                      Comments
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-400">
                      {formatNumber(currentVariation.performanceMetrics.shares)}
                    </p>
                    <p className="text-xs text-dark-muted flex items-center justify-center gap-1">
                      <Share className="w-3 h-3" />
                      Shares
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-400">
                      {currentVariation.performanceMetrics.engagementRate}%
                    </p>
                    <p className="text-xs text-dark-muted">Engagement</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => onPostVariation?.(currentVariation)}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Post to {currentVariation.socialPlatform}
                </button>
                <button className="btn-secondary">
                  Edit
                </button>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
