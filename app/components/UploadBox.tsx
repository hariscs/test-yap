'use client';

import { useState, useRef } from 'react';
import { Sparkles, Upload, FileText, Zap } from 'lucide-react';
import { COLORS } from '@/lib/constants';

interface UploadBoxProps {
  onFileUpload: (file: File) => void;
  resetTrigger?: number; // Add prop to trigger reset
  onComingSoonClick?: () => void; // Callback when feature is disabled
  isFeatureEnabled?: boolean; // Feature flag
}

export default function UploadBox({ onFileUpload, resetTrigger, onComingSoonClick, isFeatureEnabled = true }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      // Reset input to allow re-upload of same file
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    onFileUpload(file);

    // Reset input after successful upload to allow re-upload of same file
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    // Check feature flag first
    if (!isFeatureEnabled) {
      onComingSoonClick?.();
      return;
    }

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    onFileUpload(file);
  };

  const handleClick = (e: React.MouseEvent<HTMLLabelElement>) => {
    // If feature is disabled, prevent file picker and show coming soon modal
    if (!isFeatureEnabled) {
      e.preventDefault();
      onComingSoonClick?.();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative overflow-hidden transition-all duration-300 ${
          isDragging ? 'scale-105' : 'scale-100'
        }`}
      >
        {/* Animated border gradient */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>

        {/* Pulse rings */}
        {!isDragging && (
          <>
            <div className="absolute inset-0 rounded-3xl border-2 border-purple-300 animate-ping opacity-20"></div>
            <div className="absolute inset-0 rounded-3xl border-2 border-blue-300 animate-ping opacity-20" style={{ animationDelay: '0.5s' }}></div>
          </>
        )}

        <label
          htmlFor="pdf-upload"
          onClick={handleClick}
          className={`relative flex flex-col items-center justify-center w-full h-64 border-3 border-dashed rounded-3xl cursor-pointer transition-all duration-300 group ${
            isDragging
              ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 scale-105'
              : 'border-gray-300 hover:border-purple-400 hover:bg-gradient-to-br hover:from-purple-50/50 hover:to-blue-50/50'
          }`}
          style={{
            backgroundColor: isDragging ? undefined : 'rgba(255, 255, 255, 0.8)',
          }}
        >
          <div className="flex flex-col items-center justify-center relative z-10">
            {/* Icon container with gradient background */}
            <div className={`relative mb-6 transition-transform duration-300 ${isDragging ? 'scale-110' : 'group-hover:scale-110'}`}>
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-blue-400 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>

              {/* Icon box */}
              <div className="relative w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                {isDragging ? (
                  <Zap className="w-10 h-10 text-white animate-bounce" />
                ) : (
                  <Upload className="w-10 h-10 text-white" />
                )}
              </div>

              {/* Sparkles */}
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-pulse" />
              <Sparkles className="absolute -bottom-1 -left-1 w-4 h-4 text-purple-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>

            {/* Text content */}
            <div className="text-center space-y-2">
              <p className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {isDragging ? 'Drop your PDF here!' : 'Upload Your PDF'}
              </p>
              <p className="text-sm font-medium" style={{ color: COLORS.textSecondary }}>
                Click to browse or drag and drop your file
              </p>

              {/* Features */}
              <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4 text-purple-500" />
                  <span style={{ color: COLORS.textSecondary }}>PDF only</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-blue-500" />
                  <span style={{ color: COLORS.textSecondary }}>AI-powered</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-cyan-500" />
                  <span style={{ color: COLORS.textSecondary }}>Instant analysis</span>
                </div>
              </div>
            </div>
          </div>

          <input
            id="pdf-upload"
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".pdf"
            onChange={handleFileChange}
          />
        </label>
      </div>
    </div>
  );
}
