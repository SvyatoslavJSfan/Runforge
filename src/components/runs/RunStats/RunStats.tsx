import './RunStats.css';
import type { Run, RunStatus } from '../../../types/run';

type RunStatsProps = {
  runs: Run[];
};

const statuses: RunStatus[] = [
  'queued',
  'running',
  'succeeded',
  'failed',
];

const statusLabels: Record<RunStatus, string> = {
  queued: 'Queued',
  running: 'Running',
  succeeded: 'Succeeded',
  failed: 'Failed',
};

export const RunStats = ({ runs }: RunStatsProps) => {
  const counts = statuses.reduce(
    (result, status) => {
      result[status] = runs.filter(
        (run) => run.status === status
      ).length;

      return result;
    },
    {} as Record<RunStatus, number>
  );

  return (
    <section className="run-stats" aria-label="Run statistics">
      {statuses.map((status) => (
        <div
          key={status}
          className={`run-stats__card run-stats__card--${status}`}
        >
          <span>{statusLabels[status]}</span>
          <strong>{counts[status]}</strong>
        </div>
      ))}
    </section>
  );
};
