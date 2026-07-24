import { PDFParse } from 'pdf-parse';
import { AppError } from '../middleware/errorHandler.js';

// Below this, the "resume" is almost certainly a scanned image PDF with
// no real text layer, or a near-empty document — either way, nothing
// useful for ATS analysis.
const MIN_TEXT_LENGTH = 50;

/**
 * Extracts and validates text from a PDF buffer. Throws AppError (400)
 * for anything the caller should see as "please fix your file," and
 * lets unexpected errors bubble up as 500s via errorHandler.
 *
 * Uses pdf-parse v2's PDFParse class (built on a current pdfjs-dist),
 * not the old v1 function API — v1's bundled parser is years out of
 * date and fails on PDFs from some real-world exporters (e.g. ReportLab).
 */
export async function extractTextFromPdf(buffer) {
  let parser;
  let result;

  try {
    parser = new PDFParse({ data: buffer });
    result = await parser.getText();
  } catch (err) {
    throw new AppError(
      'This PDF could not be read. It may be corrupted or password-protected.',
      400
    );
  } finally {
    await parser?.destroy();
  }

  // Join clean per-page text ourselves — result.text includes a
  // "-- 1 of 2 --" page-separator artifact we don't want in the output.
  const text = (result.pages || [])
    .map((page) => page.text || '')
    .join('\n')
    .trim();

  if (text.length < MIN_TEXT_LENGTH) {
    throw new AppError(
      'No readable text was found in this PDF. It may be a scanned image rather than a text-based document — try exporting your resume directly from Word or Google Docs.',
      400
    );
  }

  return {
    text,
    pageCount: result.total,
    wordCount: text.split(/\s+/).filter(Boolean).length,
  };
}