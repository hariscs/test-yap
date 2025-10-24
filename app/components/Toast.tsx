interface ToastProps {
    message: string;
    isVisible: boolean;
}

export default function Toast({ message, isVisible }: ToastProps) {
    if (!isVisible) return null;

    return (
        <div className="fixed bottom-8 right-8 z-[9999] animate-fade-in">
            <div className="px-4 py-3 rounded-lg bg-gray-900 text-white shadow-lg border border-gray-700">
                <div className="flex items-center gap-2">
                    {message.includes("Failed") ? (
                        <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                    <span className="font-medium">{message}</span>
                </div>
            </div>
        </div>
    );
}
