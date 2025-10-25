/**
 * PDF Helper Functions
 *
 * Utility functions for PDF processing:
 * - Extract page count
 * - Validate file constraints
 * - Get PDF metadata
 */

/**
 * Get page count from PDF file
 * Uses pdfjs-dist to load PDF and count pages
 */
export async function getPDFPageCount(file: File): Promise<number> {
  try {
    // Dynamic import to avoid SSR issues
    const pdfjsLib = await import('pdfjs-dist');

    // Set worker path - use unpkg CDN which is more reliable
    const version = pdfjsLib.version;
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;

    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    // Load PDF
    const loadingTask = pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
    });

    const pdf = await loadingTask.promise;

    return pdf.numPages;
  } catch (error) {
    console.error('Failed to get PDF page count:', error);
    throw new Error('Failed to read PDF file. The file may be corrupted or password-protected.');
  }
}

/**
 * Validate PDF against all constraints
 * Returns validation result with specific error messages
 */
export async function validatePDF(file: File): Promise<{
  valid: boolean;
  error?: string;
  details?: {
    fileSize: number;
    pageCount?: number;
    maxFileSize: number;
    maxPages: number;
  };
}> {
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
  const MAX_PAGES = 3;

  // Check file size first (faster)
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds 2MB limit`,
      details: {
        fileSize: file.size,
        maxFileSize: MAX_FILE_SIZE,
        maxPages: MAX_PAGES,
      },
    };
  }

  // Check page count
  try {
    const pageCount = await getPDFPageCount(file);

    if (pageCount > MAX_PAGES) {
      return {
        valid: false,
        error: `PDF has ${pageCount} pages, maximum is ${MAX_PAGES} pages`,
        details: {
          fileSize: file.size,
          pageCount,
          maxFileSize: MAX_FILE_SIZE,
          maxPages: MAX_PAGES,
        },
      };
    }

    return {
      valid: true,
      details: {
        fileSize: file.size,
        pageCount,
        maxFileSize: MAX_FILE_SIZE,
        maxPages: MAX_PAGES,
      },
    };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Failed to validate PDF',
    };
  }
}
