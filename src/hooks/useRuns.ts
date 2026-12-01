
import { useCallback, useEffect, useState } from 'react';
import type { Run } from '../types/run';
import { getRuns } from '../services/runsService';

type UseRunsReturn = {
  runs: Run[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export const useRuns = (): UseRunsReturn => {
  const [runs, setRuns] = useState<Run[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Первоначальная загрузка
  useEffect(() => {
    let isActive = true;

    getRuns()
      .then((data) => {
        if (isActive) {
          setRuns(data);
        }
      })
      .catch((err: unknown) => {
        if (isActive) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load runs'
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  // Повторная загрузка по действию пользователя
  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getRuns();
      setRuns(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load runs'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    runs,
    isLoading,
    error,
    refetch,
  };
};
