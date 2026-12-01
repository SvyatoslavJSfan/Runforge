
import { useState } from 'react';
import { Header } from '../../components/layout/Header/Header';
import { RunsList } from '../../components/runs/RunsList/RunsList';
import { RunFilters } from '../../components/runs/RunFilters/RunFilters';
import { RunStats } from '../../components/runs/RunStats/RunStats';
import { RunDetails } from '../../components/runs/RunDetails/RunDetails';
import { Loading } from '../../components/ui/Loading/Loading';
import { useRuns } from '../../hooks/useRuns';
import { useRunFilters } from '../../hooks/useRunFilters';
import type { Run } from '../../types/run';

export const RunsPage = () => {
  const { runs, isLoading, error, refetch } = useRuns();
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);

  const {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    filteredRuns,
    resetFilters,
  } = useRunFilters(runs);

  const handleRunClick = (run: Run) => {
    setSelectedRun(run);
  };

  const handleCloseDetails = () => {
    setSelectedRun(null);
  };

  return (
    <>
      <Header runCount={runs.length} />

      {isLoading ? (
        <Loading />
      ) : error ? (
        <div className="app__error" role="alert">
          <p>Failed to load runs: {error}</p>
          <button type="button" onClick={() => void refetch()}>
            Retry
          </button>
        </div>
      ) : (
        <>
          <RunStats runs={runs} />

          <RunFilters
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            sortOrder={sortOrder}
            onSearchChange={setSearchQuery}
            onStatusChange={setStatusFilter}
            onSortChange={setSortOrder}
          />

          <RunsList
            runs={filteredRuns}
            onRunClick={handleRunClick}
            onReset={resetFilters}
          />
        </>
      )}

      {selectedRun && (
        <RunDetails
          run={selectedRun}
          onClose={handleCloseDetails}
        />
      )}
    </>
  );
};
