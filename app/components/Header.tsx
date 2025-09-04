'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Identity, Avatar, Name, Address } from '@coinbase/onchainkit/identity';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import CreditCounter from './ui/CreditCounter';

interface HeaderProps {
  credits: number;
  onPurchaseCredits: () => void;
}

export default function Header({ credits, onPurchaseCredits }: HeaderProps) {
  return (
    <header className="card p-6 mb-8">
      <div className="flex items-center justify-between">
        {/* Logo and Title */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gradient">Remix AI</h1>
            <p className="text-sm text-dark-muted">Automate your social ad creation</p>
          </div>
        </motion.div>

        {/* User Section */}
        <div className="flex items-center gap-4">
          <CreditCounter credits={credits} onPurchaseCredits={onPurchaseCredits} />
          
          <Wallet>
            <ConnectWallet className="btn-primary">
              <Avatar className="h-6 w-6" />
              <Name />
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
