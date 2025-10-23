'use client';

import { COLORS } from '@/lib/constants';

interface UploadBoxProps {
  onFileUpload: (file: File) => void;
}

export default function UploadBox({ onFileUpload }: UploadBoxProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    onFileUpload(file);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <label
        htmlFor="pdf-upload"
        className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-all hover:border-opacity-80"
        style={{
          borderColor: COLORS.border,
          backgroundColor: COLORS.gray50,
        }}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg
            className="w-12 h-12 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ color: COLORS.primary }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p className="mb-2 text-base font-semibold" style={{ color: COLORS.textPrimary }}>
            Click to upload PDF
          </p>
          <p className="text-sm" style={{ color: COLORS.textSecondary }}>
            or drag and drop
          </p>
          <p className="text-xs mt-2" style={{ color: COLORS.textSecondary }}>
            PDF files only
          </p>
        </div>
        <input
          id="pdf-upload"
          type="file"
          className="hidden"
          accept=".pdf"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
}
