
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDebounce } from './useDebounce';
import type { Run, RunStatus } from '../types/run';

export type StatusFilter = RunStatus | 'all';
export type SortOrder = 'newest' | 'oldest';

const validStatuses: StatusFilter[] = [
  'all',
  'queued',
  'running',
  'succeeded',
  'failed',
];

export const useRunFilters = (runs: Run[]) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlStatus = searchParams.get('status');
  const statusFilter: StatusFilter = validStatuses.includes(
    urlStatus as StatusFilter
  )
    ? (urlStatus as StatusFilter)
    : 'all';

  const urlSort = searchParams.get('sort');
  const sortOrder: SortOrder =
    urlSort === 'oldest' ? 'oldest' : 'newest';

  const [searchInput, setSearchInput] = useState(
    () => searchParams.get('search') ?? ''
  );

  const debouncedSearch = useDebounce(searchInput, 500);

  // Синхронизация поля поиска с URL при переходе назад/вперёд.
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setSearchInput(params.get('search') ?? '');
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Обновление URL после завершения debounce.
  useEffect(() => {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (debouncedSearch.trim() === '') {
          nextParams.delete('search');
        } else {
          nextParams.set('search', debouncedSearch);
        }

        // Не обновляем URL, если параметры не изменились.
        if (nextParams.toString() === currentParams.toString()) {
          return currentParams;
        }

        return nextParams;
      },
      { replace: true }
    );
  }, [debouncedSearch, setSearchParams]);

  const setStatusFilter = (status: StatusFilter) => {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);

      if (status === 'all') {
        nextParams.delete('status');
      } else {
        nextParams.set('status', status);
      }

      return nextParams;
    });
  };

  const setSortOrder = (order: SortOrder) => {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (order === 'newest') {
          nextParams.delete('sort');
        } else {
          nextParams.set('sort', order);
        }

        return nextParams;
      },
      { replace: true }
    );
  };

  const resetFilters = () => {
    setSearchInput('');

    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        nextParams.delete('search');
        nextParams.delete('status');

        return nextParams;
      },
      { replace: true }
    );
  };

  const filteredRuns = useMemo(() => {
    const normalizedQuery = debouncedSearch.trim().toLowerCase();

    return runs
      .filter((run) => {
        const matchesSearch =
          run.name.toLowerCase().includes(normalizedQuery) ||
          run.repository.toLowerCase().includes(normalizedQuery);

        const matchesStatus =
          statusFilter === 'all' || run.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();

        return sortOrder === 'newest'
          ? dateB - dateA
          : dateA - dateB;
      });
  }, [runs, debouncedSearch, statusFilter, sortOrder]);

  return {
    searchQuery: searchInput,
    setSearchQuery: setSearchInput,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    filteredRuns,
    resetFilters,
  };
};
