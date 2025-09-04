'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import CreateCampaign from './components/CreateCampaign';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [credits, setCredits] = useState(5); // Start with 5 credits

  const handlePurchaseCredits = () => {
    // Simulate credit purchase
    setCredits(prev => prev + 10);
  };

  const handleCreditUsed = () => {
    setCredits(prev => Math.max(0, prev - 1));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'create':
        return <CreateCampaign credits={credits} onCreditUsed={handleCreditUsed} />;
      case 'analytics':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gradient mb-4">Analytics Coming Soon</h2>
            <p className="text-dark-muted">Detailed analytics and insights for your campaigns</p>
          </div>
        );
      case 'settings':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gradient mb-4">Settings</h2>
            <p className="text-dark-muted">Configure your account and preferences</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-dark-bg to-dark-surface">
      <div className="container mx-auto px-4 py-6">
        <Header credits={credits} onPurchaseCredits={handlePurchaseCredits} />
        
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
