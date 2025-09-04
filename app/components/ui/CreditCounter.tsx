'use client';

import { useState, useEffect } from 'react';
import { Coins, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface CreditCounterProps {
  credits: number;
  onPurchaseCredits: () => void;
  variant?: 'default';
}

export default function CreditCounter({ credits, onPurchaseCredits, variant = 'default' }: CreditCounterProps) {
  const [displayCredits, setDisplayCredits] = useState(credits);

  useEffect(() => {
    setDisplayCredits(credits);
  }, [credits]);

  return (
    <motion.div
      className="flex items-center gap-4 card p-4"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center gap-2">
        <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full">
          <Coins className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm text-dark-muted">Credits Available</p>
          <motion.p
            className="text-xl font-bold text-gradient"
            key={displayCredits}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {displayCredits}
          </motion.p>
        </div>
      </div>

      <button
        onClick={onPurchaseCredits}
        className="btn-secondary flex items-center gap-2 ml-auto"
      >
        <Plus className="w-4 h-4" />
        Buy Credits
      </button>
    </motion.div>
  );
}
