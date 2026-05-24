import type { ReportCategory, Severity } from '@/types';
import { apiFetch } from './client';

export interface PhotoAnalysis {
  description: string;
  aiSummary: string;
  severity: Severity;
  category: ReportCategory;
}

const FALLBACK: PhotoAnalysis = {
  description:
    'Imaginea pare să arate o problemă de infrastructură. Detaliile vor fi verificate manual.',
  aiSummary: 'Problemă raportată — necesită verificare suplimentară pe teren.',
  severity: 3,
  category: 'other',
};

export async function analyzeReportPhoto(
  base64: string,
  hint?: string,
): Promise<{ result: PhotoAnalysis; usedFallback: boolean }> {
  try {
    const stripped = base64.includes(',') ? base64.split(',')[1] : base64;
    const result = await apiFetch<PhotoAnalysis>('/analyze-photo', {
      method: 'POST',
      body: JSON.stringify({ image: stripped, hint }),
    });
    if (!result?.severity || !result?.category) {
      throw new Error('Incomplete response');
    }
    return { result, usedFallback: false };
  } catch (err) {
    if (__DEV__) {
      console.warn('[api.analyzeReportPhoto] falling back:', err);
    }
    return { result: FALLBACK, usedFallback: true };
  }
}
