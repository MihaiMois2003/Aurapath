import { useCallback, useEffect, useState } from 'react';
import { reportService, type CreateReportInput } from '@/services/db';
import { useUserStore } from '@/store';
import type { PhotoReport } from '@/types';

export function useReports() {
  const session = useUserStore((s) => s.session);
  const [reports, setReports] = useState<PhotoReport[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!session?.user) {
      setReports([]);
      return;
    }
    setLoading(true);
    const results = await reportService.getMyReports(session.user.id);
    setReports(results);
    setLoading(false);
  }, [session?.user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const createReport = useCallback(
    async (input: CreateReportInput): Promise<PhotoReport | null> => {
      if (!session?.user) return null;
      setLoading(true);
      const report = await reportService.createReport(session.user.id, input);
      if (report) {
        setReports((prev) => [report, ...prev]);
      }
      setLoading(false);
      return report;
    },
    [session?.user],
  );

  return { reports, loading, createReport, refresh };
}
