'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Plus, Settings, Home, Sparkles } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'create', label: 'Create Campaign', icon: Plus },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <nav className="card p-2">
      <div className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                relative flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all duration-200
                ${isActive 
                  ? 'text-white bg-gradient-to-r from-purple-600 to-blue-600' 
                  : 'text-dark-muted hover:text-dark-text hover:bg-dark-surface'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden sm:inline">{item.label}</span>
              
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg -z-10"
                  transition={{ duration: 0.2 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
