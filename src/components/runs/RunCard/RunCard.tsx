import './RunCard.css';
import type { Run } from '../../../types/run';
import { StatusBadge } from '../../ui/StatusBadge/StatusBadge';

type RunCardProps = {
  run: Run;
  onClick: (run: Run) => void;
};

export const RunCard = ({ run, onClick }: RunCardProps) => {
  const formattedDate = new Date(run.createdAt).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const formattedDuration =
    run.durationSeconds !== undefined
      ? `${Math.floor(run.durationSeconds / 60)}m ${run.durationSeconds % 60}s`
      : '—';

  return (
    <button
      type="button"
      className="run-card"
      onClick={() => onClick(run)}
    >
      <div className="run-card__main">
        <h3 className="run-card__name">{run.name}</h3>
        <p className="run-card__repository">
          {run.repository} / {run.branch}
        </p>
      </div>

      <div className="run-card__meta">
        <StatusBadge status={run.status} />
        <span className="run-card__date">{formattedDate}</span>
        <span className="run-card__duration">{formattedDuration}</span>
      </div>
    </button>
  );
};
