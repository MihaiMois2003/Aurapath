import { toByteArray } from 'base64-js';
import { supabase } from '@/services/supabase';
import type { PhotoReport, ReportCategory, Severity } from '@/types';

interface DbReport {
  id: string;
  user_id: string;
  school_id: string | null;
  school_name: string | null;
  photo_url: string;
  description: string;
  ai_summary: string;
  severity: Severity;
  category: ReportCategory;
  status: 'open' | 'in_progress' | 'resolved';
  latitude: number;
  longitude: number;
  reported_by: string;
  created_at: string;
}

export interface CreateReportInput {
  schoolId?: string;
  schoolName?: string;
  photoUrl: string;
  description: string;
  aiSummary: string;
  severity: Severity;
  category: ReportCategory;
  latitude: number;
  longitude: number;
  reportedBy: string;
}

export const reportService = {
  async uploadReportPhoto(
    userId: string,
    base64: string,
    extension = 'jpg',
  ): Promise<string | null> {
    const fileName = `${userId}/${Date.now()}.${extension}`;
    const cleaned = base64.includes(',') ? base64.split(',')[1] : base64;
    try {
      const bytes = toByteArray(cleaned);
      const { error } = await supabase.storage
        .from('reports')
        .upload(fileName, bytes.buffer as ArrayBuffer, {
          contentType: `image/${extension === 'jpg' ? 'jpeg' : extension}`,
          upsert: false,
        });
      if (error) {
        console.warn('[reportService.uploadReportPhoto]', error.message);
        return null;
      }
      const { data } = supabase.storage.from('reports').getPublicUrl(fileName);
      return data.publicUrl;
    } catch (err) {
      console.warn('[reportService.uploadReportPhoto]', err);
      return null;
    }
  },

  async createReport(userId: string, input: CreateReportInput): Promise<PhotoReport | null> {
    const payload = {
      user_id: userId,
      school_id: input.schoolId ?? null,
      school_name: input.schoolName ?? null,
      photo_url: input.photoUrl,
      description: input.description,
      ai_summary: input.aiSummary,
      severity: input.severity,
      category: input.category,
      status: 'open' as const,
      latitude: input.latitude,
      longitude: input.longitude,
      reported_by: input.reportedBy,
    };
    const { data, error } = await supabase
      .from('infrastructure_reports')
      .insert(payload)
      .select()
      .single();
    if (error || !data) {
      console.warn('[reportService.createReport]', error?.message);
      return null;
    }
    return dbToReport(data as DbReport);
  },

  async getReportsBySchool(schoolId: string): Promise<PhotoReport[]> {
    const { data, error } = await supabase
      .from('infrastructure_reports')
      .select('*')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return (data as DbReport[]).map(dbToReport);
  },

  async getMyReports(userId: string): Promise<PhotoReport[]> {
    const { data, error } = await supabase
      .from('infrastructure_reports')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return (data as DbReport[]).map(dbToReport);
  },
};

function dbToReport(row: DbReport): PhotoReport {
  return {
    id: row.id,
    photoUri: row.photo_url,
    description: row.description,
    aiSummary: row.ai_summary,
    severity: row.severity,
    category: row.category,
    location: {
      latitude: row.latitude,
      longitude: row.longitude,
      schoolId: row.school_id ?? undefined,
      schoolName: row.school_name ?? undefined,
    },
    createdAt: row.created_at,
    reportedBy: row.reported_by,
  };
}
