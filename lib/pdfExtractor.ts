/**
 * PDF Text Extraction Utility (Client-Side)
 *
 * This utility extracts text from PDF files in the browser using pdfjs-dist.
 * Uses import.meta.url to properly resolve the worker path in Next.js.
 */

// Dynamic import for pdfjs-dist (client-side only)
let pdfjsLib: any = null;

/**
 * Load PDF.js library dynamically (client-side only)
 */
async function loadPdfJs() {
  if (typeof window === 'undefined') {
    throw new Error('PDF.js can only be loaded in the browser');
  }

  if (!pdfjsLib) {
    pdfjsLib = await import('pdfjs-dist');

    // Use import.meta.url to properly resolve worker path in Next.js
    // This avoids CORS and CDN loading issues
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.min.mjs',
      import.meta.url
    ).toString();
  }

  return pdfjsLib;
}

/**
 * Extract text from a PDF file
 * @param file - The PDF file to extract text from
 * @returns Promise with extracted text
 */
export async function extractPDFText(file: File): Promise<string> {
  try {
    // Load pdfjs-dist dynamically (client-side only)
    const pdfjs = await loadPdfJs();

    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    // Load PDF document
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdfDocument = await loadingTask.promise;

    const numPages = pdfDocument.numPages;

    const textParts: string[] = [];

    // Extract text from each page
    for (let i = 1; i <= numPages; i++) {
      try {
        const page = await pdfDocument.getPage(i);
        const textContent = await page.getTextContent();

        // Extract each text item
        const pageText = textContent.items
          .map((item: any) => item.str)
          .filter((str: string) => str.trim().length > 0)
          .join(' ');

        if (pageText.trim()) {
          textParts.push(`\n\n--- Page ${i} ---\n${pageText}`);
        }
      } catch (pageError) {
        // Continue with other pages
      }
    }

    const combinedText = textParts.join('').trim();

    if (!combinedText) {
      throw new Error('No text could be extracted from PDF. The PDF might be image-based or empty.');
    }

    return combinedText;
  } catch (error) {
    throw new Error(`Failed to extract text from PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Validate PDF file before extraction
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export function validatePDFFile(file: File): { valid: boolean; error?: string } {
  const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

  if (!file) {
    return { valid: false, error: 'No file selected' };
  }

  if (file.type !== 'application/pdf') {
    return { valid: false, error: 'Please upload a PDF file' };
  }

  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'File size exceeds 50 MB limit' };
  }

  return { valid: true };
}
