import fs from 'fs';
import { LegalSourceService } from './legalSourceService';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { PDFParse } = require('pdf-parse');

export interface ExtractedSection {
  chapterNumber?: string;
  chapterTitle?: string;
  sectionNumber: string;
  sectionTitle: string;
  provisionText: string;
  pageNumber: number;
}

export interface ExtractedChapter {
  chapterNumber: string;
  chapterTitle: string;
  startPage: number;
  endPage?: number;
}

export interface PDFExtractionResult {
  sourceHash: string;
  totalPages: number;
  chapters: ExtractedChapter[];
  sections: ExtractedSection[];
  failedPages: number[];
  ocrRequiredPages: number[];
}

export class PDFExtractionService {
  /**
   * Verifies SHA-256 source hash before processing PDF.
   */
  static verifySourceHash(filePath: string, expectedHash: string): boolean {
    const computedHash = LegalSourceService.calculateSHA256(filePath);
    return computedHash.toLowerCase() === expectedHash.toLowerCase();
  }

  /**
   * Deterministically parses PDF text and extracts Chapters & Sections.
   */
  static async extractCorpusPDF(filePath: string, expectedHash?: string): Promise<PDFExtractionResult> {
    if (!fs.existsSync(filePath)) {
      throw new Error(`PDF file not found at path: ${filePath}`);
    }

    // 1. SHA-256 Checksum Validation before reading
    const sourceHash = LegalSourceService.calculateSHA256(filePath);
    if (expectedHash && sourceHash.toLowerCase() !== expectedHash.toLowerCase()) {
      throw new Error(`SOURCE_HASH_MISMATCH: Computed hash (${sourceHash}) does not match expected hash (${expectedHash}).`);
    }

    const dataBuffer = new Uint8Array(fs.readFileSync(filePath));
    const parser = new PDFParse(dataBuffer);
    const pdfResult = await parser.getText();

    const totalPages = pdfResult.pages ? pdfResult.pages.length : (pdfResult.total || 0);
    const chapters: ExtractedChapter[] = [];
    const sections: ExtractedSection[] = [];
    const failedPages: number[] = [];
    const ocrRequiredPages: number[] = [];

    let currentChapterNum = 'CHAPTER I';
    let currentChapterTitle = 'PRELIMINARY';

    const chapterRegex = /CHAPTER\s+([I|V|X|L|C|D|M|\d]+)\s*\n*([^\n]*)/i;

    const pages = pdfResult.pages || [];

    for (const pageObj of pages) {
      const pageNum = pageObj.num;
      const pageText = (pageObj.text || '').trim();

      if (!pageText || pageText.length < 20) {
        ocrRequiredPages.push(pageNum);
        continue;
      }

      // Detect Chapter Header
      const chapterMatch = pageText.match(chapterRegex);
      if (chapterMatch) {
        currentChapterNum = `CHAPTER ${chapterMatch[1]}`;
        currentChapterTitle = chapterMatch[2].trim() || 'GENERAL PROVISIONS';
        chapters.push({
          chapterNumber: currentChapterNum,
          chapterTitle: currentChapterTitle,
          startPage: pageNum,
        });
      }

      // Skip the "ARRANGEMENT OF SECTIONS" table of contents pages to extract body sections
      if (pageText.includes('ARRANGEMENT OF SECTIONS') && pageNum < 30) {
        continue;
      }

      const lines = pageText.split('\n');
      let currentSectionNum: string | null = null;
      let currentSectionTitle = '';
      let currentBodyLines: string[] = [];
      let currentSectionPage = pageNum;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        // Match section start e.g. "1. Short title...", "479. Maximum period...", "103. Punishment..."
        const startMatch = line.match(/^(\d+[A-Z]?)\.\s+(.*)/);

        if (
          startMatch &&
          !line.includes('Act No.') &&
          !line.includes('ARRANGEMENT OF SECTIONS') &&
          !line.includes('THE GAZETTE OF INDIA') &&
          !line.includes('CHAPTER')
        ) {
          if (currentSectionNum && currentBodyLines.join(' ').trim().length > 10) {
            sections.push({
              chapterNumber: currentChapterNum,
              chapterTitle: currentChapterTitle,
              sectionNumber: currentSectionNum,
              sectionTitle: currentSectionTitle,
              provisionText: currentBodyLines.join('\n').trim(),
              pageNumber: currentSectionPage,
            });
          }

          currentSectionNum = startMatch[1];
          const rawTitle = startMatch[2];

          const periodIdx = rawTitle.indexOf('.');
          if (periodIdx !== -1 && periodIdx < 80) {
            currentSectionTitle = rawTitle.substring(0, periodIdx + 1).trim();
            const rest = rawTitle.substring(periodIdx + 1).trim();
            currentBodyLines = rest ? [rest] : [];
          } else {
            currentSectionTitle = rawTitle.substring(0, 60).trim();
            currentBodyLines = [rawTitle];
          }
          currentSectionPage = pageNum;
        } else if (currentSectionNum) {
          currentBodyLines.push(line);
        }
      }

      if (currentSectionNum && currentBodyLines.join(' ').trim().length > 10) {
        sections.push({
          chapterNumber: currentChapterNum,
          chapterTitle: currentChapterTitle,
          sectionNumber: currentSectionNum,
          sectionTitle: currentSectionTitle,
          provisionText: currentBodyLines.join('\n').trim(),
          pageNumber: currentSectionPage,
        });
      }
    }

    // Deduplicate sections extracted across page boundaries
    const uniqueSections: ExtractedSection[] = [];
    const seenSectionNums = new Set<string>();

    for (const sec of sections) {
      if (!seenSectionNums.has(sec.sectionNumber)) {
        seenSectionNums.add(sec.sectionNumber);
        uniqueSections.push(sec);
      }
    }

    return {
      sourceHash,
      totalPages,
      chapters,
      sections: uniqueSections,
      failedPages,
      ocrRequiredPages,
    };
  }
}
