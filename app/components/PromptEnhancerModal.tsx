'use client';

import { useState } from 'react';
import { X, Copy, Check, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { COLORS, GRADIENTS } from '@/lib/constants';
import { validateQuery } from '@/lib/utils/queryValidator';

interface PromptEnhancerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate?: (input: string) => Promise<string>;
  title?: string;
  description?: string;
}

/**
 * Pure deterministic prompt enhancer function
 */
function enhancePrompt(raw: string): string {
  // 1. Normalize input
  const input = raw.trim();
  if (!input) return '';

  // 2. Detect intent from keywords
  const lowerInput = input.toLowerCase();
  let intent = 'general';
  if (lowerInput.includes('summarize') || lowerInput.includes('summary')) {
    intent = 'summarize';
  } else if (lowerInput.includes('write') || lowerInput.includes('draft') || lowerInput.includes('create')) {
    intent = 'generate';
  } else if (lowerInput.includes('improve') || lowerInput.includes('rewrite') || lowerInput.includes('make better')) {
    intent = 'rewrite';
  } else if (lowerInput.includes('explain') || lowerInput.includes('teach') || lowerInput.includes('like i am 5')) {
    intent = 'explain';
  }

  // 3. Build the system role
  let role = '';
  let taskDescription = '';
  switch (intent) {
    case 'summarize':
      role = 'You are a professional editor who creates concise and accurate summaries.';
      taskDescription = 'Summarize the information from the PDF document as requested.';
      break;
    case 'generate':
      role = 'You are a senior content writer who creates clear and engaging content.';
      taskDescription = 'Generate content based on the information in the PDF document.';
      break;
    case 'rewrite':
      role = 'You are a writing assistant who improves clarity, tone, and structure.';
      taskDescription = 'Improve and rewrite the content while maintaining the original meaning.';
      break;
    case 'explain':
      role = 'You are an expert teacher who explains complex topics in simple language.';
      taskDescription = 'Explain the concepts from the PDF document in clear, simple terms.';
      break;
    default:
      role = 'You are an AI assistant. Follow the user instructions carefully.';
      taskDescription = 'Respond to the user request based on the PDF document content.';
  }

  // 4. Add context enrichment
  let contextNotes: string[] = [];
  contextNotes.push('You have access to the PDF context: fileName, summary, and keyPoints.');
  contextNotes.push('Reference specific sections or information from the PDF in your response.');
  contextNotes.push('If the user request is ambiguous, ask for clarification.');
  contextNotes.push('Preserve the original intent of the user.');

  // Domain detection
  if (lowerInput.includes('legal') || lowerInput.includes('contract') || lowerInput.includes('agreement')) {
    contextNotes.push('Use neutral, formal language. Do not give actual legal advice.');
  } else if (lowerInput.includes('medical') || lowerInput.includes('health') || lowerInput.includes('diagnosis')) {
    contextNotes.push('Use medically accurate wording. Remind the user to consult a doctor.');
  } else if (lowerInput.includes('finance') || lowerInput.includes('investment') || lowerInput.includes('stock')) {
    contextNotes.push('Use clear and responsible wording. Avoid guaranteed outcomes.');
  }

  // 5. Add output formatting
  let outputFormat = '';
  if (lowerInput.includes('list') || lowerInput.includes('bullet') || lowerInput.includes('step')) {
    outputFormat = 'Return the answer in bullet points or numbered steps.';
  } else if (lowerInput.includes('email')) {
    outputFormat = 'Return the answer as a professional email.';
  } else {
    outputFormat = 'Return the answer in a structured format with headings if needed.';
  }

  // 6. Add constraints
  const constraints = [
    'Ask clarifying questions if the request is vague',
    'Do not change the meaning of the user\'s request',
    'Keep the answer concise if possible',
    'Do not invent facts that are not present in the PDF document',
    'If you do not know, say you do not know',
    'Be explicit and practical',
  ];

  // 7. Compose final prompt
  const finalPrompt = `${role}

Task:
${taskDescription}

Context:
${contextNotes.join('\n')}

Output format:
${outputFormat}

Constraints:
${constraints.map(c => `- ${c}`).join('\n')}

User input:
"${input}"`;

  return finalPrompt;
}

export default function PromptEnhancerModal({
  isOpen,
  onClose,
  onGenerate,
  title = 'Prompt Enhancer',
  description = 'Type your idea, generate, and copy the enhanced prompt.',
}: PromptEnhancerModalProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!input.trim() || isGenerating) return;

    // Validate the input using queryValidator
    const validation = validateQuery(input);

    if (!validation.isValid) {
      setValidationError(
        validation.reason || 'Please provide a meaningful prompt related to your PDF document.'
      );
      setOutput('');
      return;
    }

    // Clear any previous validation errors
    setValidationError(null);
    setIsGenerating(true);

    try {
      if (onGenerate) {
        const enhanced = await onGenerate(input);
        setOutput(enhanced);
      } else {
        // Use the deterministic enhancer function
        const enhanced = enhancePrompt(input);
        setOutput(enhanced);
      }
    } catch (error) {
      console.error('Error generating prompt:', error);
      setOutput('Error generating enhanced prompt. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleClose = () => {
    setInput('');
    setOutput('');
    setIsCopied(false);
    setValidationError(null);
    onClose();
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-scaleIn"
        style={{ borderColor: COLORS.border }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r ${GRADIENTS.bgLight}`} style={{ borderColor: COLORS.border }}>
          <div className="flex items-center gap-3">
            <div className={`p-2.5 bg-gradient-to-br ${GRADIENTS.primary} rounded-xl shadow-md flex-shrink-0`}>
              <Sparkles className="w-5 h-5 text-white" strokeWidth={2.5} fill="currentColor" />
            </div>
            <div className="pr-4">
              <h2 className="text-xl font-semibold font-display" style={{ color: COLORS.textPrimary }}>{title}</h2>
              <p className="text-sm font-inter mt-0.5" style={{ color: COLORS.textSecondary }}>{description}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-gray-500 hover:text-gray-700" strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6" style={{ backgroundColor: COLORS.white }}>
          {/* Input Section */}
          <div>
            <label className="block text-sm font-medium font-inter mb-2" style={{ color: COLORS.textPrimary }}>
              Your Prompt
            </label>
            <textarea
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Type your prompt or question here..."
              className={`w-full px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 text-sm font-inter ${
                validationError
                  ? 'border-red-500 focus:ring-red-500'
                  : 'focus:ring-purple-500 focus:border-transparent'
              }`}
              style={{
                borderColor: validationError ? '#ef4444' : COLORS.border,
                color: COLORS.textPrimary
              }}
              rows={4}
            />
            {validationError && (
              <div className="mt-2 flex items-start gap-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={2} />
                <p className="font-inter">{validationError}</p>
              </div>
            )}
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!input.trim() || isGenerating}
            className={`w-full py-3 px-4 text-white font-medium font-display rounded-lg transition-all flex items-center justify-center gap-2 ${
              !input.trim() || isGenerating
                ? 'bg-gray-300 cursor-not-allowed'
                : `bg-gradient-to-r ${GRADIENTS.primary} hover:scale-[1.02] shadow-md`
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2} />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" strokeWidth={2} />
                <span>Generate Enhanced Prompt</span>
              </>
            )}
          </button>

          {/* Output Section */}
          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium font-inter" style={{ color: COLORS.textPrimary }}>
                  Enhanced Prompt
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium font-inter hover:bg-purple-100 rounded-lg transition-colors"
                  style={{ color: COLORS.textPrimary }}
                  title="Copy to clipboard"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-green-600" strokeWidth={2} />
                      <span className="text-green-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" strokeWidth={2} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="relative">
                <textarea
                  value={output}
                  readOnly
                  className="w-full px-4 py-3 bg-purple-50 border rounded-lg resize-none text-sm font-inter"
                  style={{ borderColor: COLORS.border, color: COLORS.textPrimary }}
                  rows={10}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex justify-end gap-3" style={{ borderColor: COLORS.border, backgroundColor: COLORS.white }}>
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium font-display text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Close
          </button>
          {output && (
            <button
              onClick={() => {
                handleCopy();
                setTimeout(handleClose, 500);
              }}
              className={`px-4 py-2 text-sm font-medium font-display text-white rounded-lg transition-all hover:scale-105 bg-gradient-to-r ${GRADIENTS.primary}`}
            >
              Copy & Close
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
