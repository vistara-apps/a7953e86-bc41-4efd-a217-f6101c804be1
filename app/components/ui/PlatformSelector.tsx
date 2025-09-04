'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SocialPlatform } from '../../types';

interface PlatformSelectorProps {
  selectedPlatforms: SocialPlatform[];
  onPlatformToggle: (platform: SocialPlatform) => void;
  variant?: 'tiktok' | 'instagram';
}

const platforms = [
  {
    id: 'tiktok' as SocialPlatform,
    name: 'TikTok',
    icon: '🎵',
    color: 'from-pink-500 to-red-500',
    description: 'Short-form video content'
  },
  {
    id: 'instagram' as SocialPlatform,
    name: 'Instagram',
    icon: '📸',
    color: 'from-purple-500 to-pink-500',
    description: 'Photo & story content'
  }
];

export default function PlatformSelector({
  selectedPlatforms,
  onPlatformToggle,
  variant
}: PlatformSelectorProps) {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-dark-text mb-4">Select Target Platforms</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {platforms.map((platform) => {
          const isSelected = selectedPlatforms.includes(platform.id);
          
          return (
            <motion.button
              key={platform.id}
              onClick={() => onPlatformToggle(platform.id)}
              className={`
                p-4 rounded-lg border-2 transition-all duration-200 text-left
                ${isSelected 
                  ? 'border-purple-500 bg-purple-500/10' 
                  : 'border-dark-border hover:border-purple-400 bg-dark-surface'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-3">
                <div className={`
                  text-2xl p-2 rounded-full bg-gradient-to-r ${platform.color}
                `}>
                  {platform.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-dark-text">{platform.name}</h4>
                  <p className="text-sm text-dark-muted">{platform.description}</p>
                </div>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto text-purple-400"
                  >
                    ✓
                  </motion.div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {selectedPlatforms.length === 0 && (
        <p className="text-sm text-dark-muted mt-4 text-center">
          Select at least one platform to generate ads
        </p>
      )}
    </div>
  );
}
