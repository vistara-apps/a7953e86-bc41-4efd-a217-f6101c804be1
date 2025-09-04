'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle } from 'lucide-react';

interface PostButtonProps {
  onPost: () => Promise<void>;
  disabled?: boolean;
  variant?: 'enabled' | 'disabled';
  platform?: string;
}

export default function PostButton({ onPost, disabled = false, variant = 'enabled', platform }: PostButtonProps) {
  const [isPosting, setIsPosting] = useState(false);
  const [isPosted, setIsPosted] = useState(false);

  const handlePost = async () => {
    if (disabled || isPosting) return;

    setIsPosting(true);
    try {
      await onPost();
      setIsPosted(true);
      setTimeout(() => setIsPosted(false), 3000);
    } catch (error) {
      console.error('Failed to post:', error);
    } finally {
      setIsPosting(false);
    }
  };

  const getButtonContent = () => {
    if (isPosted) {
      return (
        <>
          <CheckCircle className="w-4 h-4" />
          Posted Successfully!
        </>
      );
    }

    if (isPosting) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Posting...
        </>
      );
    }

    return (
      <>
        <Send className="w-4 h-4" />
        Post to {platform || 'Social Media'}
      </>
    );
  };

  const getButtonClass = () => {
    if (isPosted) return 'bg-green-600 hover:bg-green-700';
    if (disabled || isPosting) return 'bg-gray-600 cursor-not-allowed';
    return 'btn-primary';
  };

  return (
    <motion.button
      onClick={handlePost}
      disabled={disabled || isPosting}
      className={`${getButtonClass()} flex items-center justify-center gap-2`}
      whileHover={!disabled && !isPosting ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isPosting ? { scale: 0.95 } : {}}
    >
      {getButtonContent()}
    </motion.button>
  );
}
