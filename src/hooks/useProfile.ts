import { useCallback, useEffect, useState } from 'react';
import { profileService, type DbProfile } from '@/services/db';
import { useUserStore } from '@/store';

export function useProfile() {
  const session = useUserStore((s) => s.session);
  const [profile, setProfile] = useState<DbProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!session?.user) {
      setProfile(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const result = await profileService.getProfile(session.user.id);
    setProfile(result);
    setLoading(false);
  }, [session?.user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { profile, loading, refresh };
}
