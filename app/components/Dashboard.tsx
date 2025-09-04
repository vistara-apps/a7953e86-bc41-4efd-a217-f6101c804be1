'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockPerformanceData, mockAdVariations } from '../lib/mockData';

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');
  const [metrics, setMetrics] = useState({
    totalCampaigns: 12,
    activeAds: 8,
    totalSpend: 2340,
    avgEngagement: 12.4,
    totalImpressions: 156800,
    totalClicks: 12400,
    conversionRate: 8.3,
    roas: 4.2
  });

  const topPerformingAd = mockAdVariations.reduce((best, current) => 
    current.performanceMetrics.engagementRate > best.performanceMetrics.engagementRate ? current : best
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Dashboard</h1>
          <p className="text-dark-muted mt-1">Track your ad performance and insights</p>
        </div>
        
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-dark-surface border border-dark-border rounded-lg px-4 py-2 text-dark-text"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          className="metric-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/20 rounded-full">
              <BarChart3 className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-dark-muted text-sm">Total Campaigns</p>
              <p className="text-2xl font-bold text-dark-text">{metrics.totalCampaigns}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="metric-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-500/20 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-dark-muted text-sm">Active Ads</p>
              <p className="text-2xl font-bold text-dark-text">{metrics.activeAds}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="metric-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500/20 rounded-full">
              <DollarSign className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-dark-muted text-sm">Total Spend</p>
              <p className="text-2xl font-bold text-dark-text">${metrics.totalSpend}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="metric-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-500/20 rounded-full">
              <Activity className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-dark-muted text-sm">Avg Engagement</p>
              <p className="text-2xl font-bold text-dark-text">{metrics.avgEngagement}%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Performance Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-dark-text mb-6">Performance Over Time</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                fontSize={12}
              />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="impressions" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                name="Impressions"
              />
              <Line 
                type="monotone" 
                dataKey="clicks" 
                stroke="#06B6D4" 
                strokeWidth={2}
                name="Clicks"
              />
              <Line 
                type="monotone" 
                dataKey="conversions" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Conversions"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Ad */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Top Performing Ad</h3>
          <div className="bg-dark-surface rounded-lg p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                {topPerformingAd.visualStyle[0]}
              </div>
              <div>
                <p className="font-semibold text-dark-text">{topPerformingAd.visualStyle}</p>
                <p className="text-sm text-dark-muted capitalize">{topPerformingAd.socialPlatform}</p>
              </div>
            </div>
            <p className="text-sm text-dark-text mb-2">{topPerformingAd.adCopy.headline}</p>
            <div className="flex justify-between text-sm">
              <span className="text-dark-muted">Engagement Rate</span>
              <span className="font-semibold text-green-400">
                {topPerformingAd.performanceMetrics.engagementRate}%
              </span>
            </div>
          </div>
        </div>

        {/* Platform Performance */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Platform Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-dark-surface rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📸</span>
                <span className="font-medium text-dark-text">Instagram</span>
              </div>
              <div className="text-right">
                <p className="font-semibold text-purple-400">12.1%</p>
                <p className="text-xs text-dark-muted">Avg Engagement</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-dark-surface rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎵</span>
                <span className="font-medium text-dark-text">TikTok</span>
              </div>
              <div className="text-right">
                <p className="font-semibold text-pink-400">13.2%</p>
                <p className="text-xs text-dark-muted">Avg Engagement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
