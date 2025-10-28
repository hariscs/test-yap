'use client';

import { useRouter } from 'next/navigation';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  toolName: string;
}

export default function ComingSoonModal({ isOpen, onClose, toolName }: ComingSoonModalProps) {
  const router = useRouter();

  const handleReadArticles = () => {
    router.push('/articles');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-4">
          Coming Soon!
        </h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed">
          Our <span className="font-semibold text-gray-900">{toolName}</span> PDF analysis feature is launching soon.
          Meanwhile, explore our expert articles and insights.
        </p>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleReadArticles}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]"
          >
            Read Our Articles
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>

        {/* Additional info */}
        <p className="text-xs text-gray-500 text-center mt-6">
          Want to be notified when we launch? Follow us for updates!
        </p>
      </div>
    </div>
  );
}
