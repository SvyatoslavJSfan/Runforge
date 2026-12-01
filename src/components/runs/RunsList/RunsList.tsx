import type { Run } from '../../../types/run';
import { RunCard } from '../RunCard/RunCard';
import './RunsList.css';

type RunsListProps = {
  runs: Run[];
  onRunClick: (run: Run) => void;
  onReset: () => void;
};

export const RunsList = ({
  runs,
  onRunClick,
  onReset,
}: RunsListProps) => {
  if (runs.length === 0) {
    return (
      <div className="runs-list__empty">
        <p>No runs found.</p>
        <span>Try changing your search or filters.</span>
        <button type="button" onClick={onReset}>
          Clear search and filters
        </button>
      </div>
    );
  }

  return (
    <div className="runs-list">
      {runs.map((run) => (
        <RunCard
          key={run.id}
          run={run}
          onClick={onRunClick}
        />
      ))}
    </div>
  );
};