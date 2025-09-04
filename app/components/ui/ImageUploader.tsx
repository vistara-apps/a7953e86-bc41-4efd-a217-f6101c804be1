'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  uploadedImage?: string;
  onRemoveImage?: () => void;
  variant?: 'default';
}

export default function ImageUploader({
  onImageUpload,
  uploadedImage,
  onRemoveImage,
  variant = 'default'
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageUpload(acceptedFiles[0]);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false)
  });

  if (uploadedImage) {
    return (
      <motion.div
        className="relative card p-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="relative aspect-video rounded-lg overflow-hidden bg-dark-surface">
          <img
            src={uploadedImage}
            alt="Uploaded product"
            className="w-full h-full object-cover"
          />
          {onRemoveImage && (
            <button
              onClick={onRemoveImage}
              className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
        <p className="text-sm text-dark-muted mt-2">Product image uploaded</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      {...getRootProps()}
      className={`
        card p-8 text-center cursor-pointer transition-all duration-200 
        ${isDragActive || isDragging ? 'border-purple-500 bg-purple-500/10 glow-purple' : 'border-dark-border hover:border-purple-400'}
      `}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <input {...getInputProps()} />
      
      <AnimatePresence mode="wait">
        {isDragActive ? (
          <motion.div
            key="dragging"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="p-4 bg-purple-500/20 rounded-full">
              <Upload className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <p className="text-lg font-semibold text-purple-400">Drop your product image here</p>
              <p className="text-sm text-dark-muted">Release to upload</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="default"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="p-4 bg-dark-surface rounded-full">
              <Image className="w-8 h-8 text-dark-muted" />
            </div>
            <div>
              <p className="text-lg font-semibold text-dark-text">Upload Product Image</p>
              <p className="text-sm text-dark-muted">
                Drag & drop or click to select your product image
              </p>
              <p className="text-xs text-dark-muted mt-1">
                Supports JPEG, PNG, GIF, WebP (max 10MB)
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
