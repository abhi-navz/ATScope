import { jsPDF } from 'jspdf';

// Mirrors the design system's tokens (client/src/index.css) so the PDF
// doesn't feel like a different product from the app itself.
const COLORS = {
  brand: [37, 99, 235], // brand-600
  brandDark: [30, 58, 138], // brand-900
  slate900: [15, 23, 42],
  slate600: [71, 85, 105],
  slate400: [148, 163, 184],
  slate200: [226, 232, 240],
  strong: [22, 163, 74],
  moderate: [217, 119, 6],
  weak: [220, 38, 38],
};

const PAGE = { width: 210, height: 297 }; // A4, mm
const MARGIN = 18;
const CONTENT_WIDTH = PAGE.width - MARGIN * 2;

function scoreBand(score) {
  if (score >= 75) return { color: COLORS.strong, label: 'Strong' };
  if (score >= 50) return { color: COLORS.moderate, label: 'Moderate' };
  return { color: COLORS.weak, label: 'Needs work' };
}

function ensureSpace(doc, y, needed) {
  if (y + needed > PAGE.height - 25) {
    doc.addPage();
    return MARGIN;
  }
  return y;
}

function addSectionHeading(doc, text, y) {
  y = ensureSpace(doc, y, 14);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...COLORS.slate900);
  doc.text(text, MARGIN, y);
  doc.setDrawColor(...COLORS.slate200);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, y + 2, PAGE.width - MARGIN, y + 2);
  return y + 9;
}

function addParagraph(doc, text, y, { fontSize = 10, color = COLORS.slate600, lineHeight = 5 } = {}) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(fontSize);
  doc.setTextColor(...color);
  const lines = doc.splitTextToSize(text, CONTENT_WIDTH);
  for (const line of lines) {
    y = ensureSpace(doc, y, lineHeight);
    doc.text(line, MARGIN, y);
    y += lineHeight;
  }
  return y;
}

function addBulletList(doc, items, y, { markerColor = COLORS.brand } = {}) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);

  for (const item of items) {
    const lines = doc.splitTextToSize(item, CONTENT_WIDTH - 6);
    y = ensureSpace(doc, y, lines.length * 5 + 1);

    doc.setFillColor(...markerColor);
    doc.circle(MARGIN + 1, y - 1.3, 0.8, 'F');

    doc.setTextColor(...COLORS.slate600);
    lines.forEach((line, i) => {
      doc.text(line, MARGIN + 5, y + i * 5);
    });
    y += lines.length * 5 + 2;
  }
  return y + 2;
}

function addChipRow(doc, items, y, { fillColor, textColor }) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  let x = MARGIN;
  const rowHeight = 7;
  const gap = 3;

  y = ensureSpace(doc, y, rowHeight);

  for (const item of items) {
    const textWidth = doc.getTextWidth(item);
    const chipWidth = textWidth + 6;

    if (x + chipWidth > PAGE.width - MARGIN) {
      x = MARGIN;
      y += rowHeight + gap;
      y = ensureSpace(doc, y, rowHeight);
    }

    doc.setFillColor(...fillColor);
    doc.roundedRect(x, y - 5, chipWidth, 6.5, 2, 2, 'F');
    doc.setTextColor(...textColor);
    doc.text(item, x + 3, y - 0.6);

    x += chipWidth + gap;
  }
  return y + rowHeight;
}

function addScoreCard(doc, x, y, width, label, score) {
  const hasScore = score !== null && score !== undefined;
  const band = hasScore ? scoreBand(score) : { color: COLORS.slate400, label: 'N/A' };
  const height = 28;

  doc.setDrawColor(...COLORS.slate200);
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, width, height, 3, 3, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...band.color);
  doc.text(hasScore ? String(score) : '—', x + width / 2, y + 14, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.slate600);
  doc.text(label, x + width / 2, y + 20, { align: 'center' });

  doc.setFontSize(8);
  doc.setTextColor(...band.color);
  doc.text(band.label, x + width / 2, y + 25, { align: 'center' });
}

function addFootersToAllPages(doc, fileName) {
  const totalPages = doc.internal.getNumberOfPages();
  const generatedOn = new Date().toLocaleDateString(undefined, {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...COLORS.slate200);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, PAGE.height - 15, PAGE.width - MARGIN, PAGE.height - 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.slate400);
    doc.text('Generated using ATScope', MARGIN, PAGE.height - 10);
    doc.text(generatedOn, PAGE.width / 2, PAGE.height - 10, { align: 'center' });
    doc.text(`Page ${i} of ${totalPages}`, PAGE.width - MARGIN, PAGE.height - 10, { align: 'right' });
  }
}

/**
 * Builds the full ATScope analysis PDF report and returns the jsPDF
 * instance. Call .save(filename) on the result, or use downloadReport()
 * below for the common case.
 */
export function buildReportDocument(analysis, fileName) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const {
    atsScore, jobMatchScore, summary, strengths, weaknesses,
    missingKeywords, missingSkills, improvements, bulletPointSuggestions,
  } = analysis;

  // --- Header band ---
  doc.setFillColor(...COLORS.brandDark);
  doc.rect(0, 0, PAGE.width, 32, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('Resume Analysis Report', MARGIN, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(191, 219, 254);
  doc.text('Generated by ATScope', MARGIN, 23);
  if (fileName) {
    doc.text(fileName, PAGE.width - MARGIN, 23, { align: 'right' });
  }

  let y = 46;

  const cardWidth = (CONTENT_WIDTH - 8) / 2;
  addScoreCard(doc, MARGIN, y, cardWidth, 'ATS Score', atsScore);
  addScoreCard(doc, MARGIN + cardWidth + 8, y, cardWidth, 'Job Match Score', jobMatchScore);
  y += 38;

  y = addSectionHeading(doc, 'Summary', y);
  y = addParagraph(doc, summary, y) + 4;

  if (strengths?.length) {
    y = addSectionHeading(doc, 'Strengths', y);
    y = addBulletList(doc, strengths, y, { markerColor: COLORS.strong });
  }

  if (weaknesses?.length) {
    y = addSectionHeading(doc, 'Weaknesses', y);
    y = addBulletList(doc, weaknesses, y, { markerColor: COLORS.moderate });
  }

  if (missingKeywords?.length || missingSkills?.length) {
    y = addSectionHeading(doc, 'Missing Keywords & Skills', y);
    if (missingKeywords?.length) {
      y = ensureSpace(doc, y, 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.slate400);
      doc.text('KEYWORDS', MARGIN, y);
      y += 5;
      y = addChipRow(doc, missingKeywords, y, { fillColor: [254, 242, 242], textColor: COLORS.weak }) + 3;
    }
    if (missingSkills?.length) {
      y = ensureSpace(doc, y, 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.slate400);
      doc.text('SKILLS', MARGIN, y);
      y += 5;
      y = addChipRow(doc, missingSkills, y, { fillColor: [255, 251, 235], textColor: COLORS.moderate }) + 3;
    }
    y += 3;
  }

  if (improvements?.length) {
    y = addSectionHeading(doc, 'Recommendations', y);
    y = addBulletList(doc, improvements, y, { markerColor: COLORS.brand });
  }

  if (bulletPointSuggestions?.length) {
    y = addSectionHeading(doc, 'Improved Bullet Points', y);
    for (const { original, improved } of bulletPointSuggestions) {
      const originalLines = doc.splitTextToSize(`Before: ${original}`, CONTENT_WIDTH);
      const improvedLines = doc.splitTextToSize(`After: ${improved}`, CONTENT_WIDTH);
      const blockHeight = (originalLines.length + improvedLines.length) * 5 + 6;

      y = ensureSpace(doc, y, blockHeight);

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.slate400);
      originalLines.forEach((line, i) => doc.text(line, MARGIN, y + i * 5));
      y += originalLines.length * 5 + 1;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.slate900);
      improvedLines.forEach((line, i) => doc.text(line, MARGIN, y + i * 5));
      y += improvedLines.length * 5 + 5;
    }
  }

  addFootersToAllPages(doc, fileName);

  return doc;
}

export function downloadReport(analysis, fileName) {
  const doc = buildReportDocument(analysis, fileName);
  const safeName = (fileName || 'resume').replace(/\.pdf$/i, '');
  doc.save(`ATScope-Analysis-${safeName}.pdf`);
}