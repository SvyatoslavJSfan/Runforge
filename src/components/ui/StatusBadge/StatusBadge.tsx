import './StatusBadge.css';
import type { RunStatus } from '../../../types/run';

type StatusBadgeProps = {
  status: RunStatus;
};

const statusLabels: Record<RunStatus, string> = {
  queued: 'Queued',
  running: 'Running',
  succeeded: 'Succeeded',
  failed: 'Failed',
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span className={`status-badge status-badge--${status}`}>
      {statusLabels[status]}
    </span>
  );
};
