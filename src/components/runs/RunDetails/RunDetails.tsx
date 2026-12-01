import './RunDetails.css';
import { useEffect } from 'react';
import type { Run } from '../../../types/run';
import { StatusBadge } from '../../ui/StatusBadge/StatusBadge';

type RunDetailsProps = {
  run: Run;
  onClose: () => void;
};

export const RunDetails = ({ run, onClose }: RunDetailsProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const formattedDate = new Date(run.createdAt).toLocaleString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const formattedDuration =
    run.durationSeconds !== undefined
      ? `${Math.floor(run.durationSeconds / 60)}m ${run.durationSeconds % 60}s`
      : 'Not available';

  return (
    <div className="run-details">
      <button
        type="button"
        className="run-details__backdrop"
        aria-label="Close run details"
        onClick={onClose}
      />

      <aside
        className="run-details__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="run-details-title"
      >
        <header className="run-details__header">
          <h2 id="run-details-title">Run details</h2>

          <button
            type="button"
            className="run-details__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <div className="run-details__content">
          <section className="run-details__section">
            <h3>{run.name}</h3>
            <StatusBadge status={run.status} />
          </section>

          <section className="run-details__section">
            <h4>General information</h4>

            <dl className="run-details__info">
              <div>
                <dt>Repository</dt>
                <dd>{run.repository}</dd>
              </div>

              <div>
                <dt>Branch</dt>
                <dd>{run.branch}</dd>
              </div>

              <div>
                <dt>Created at</dt>
                <dd>{formattedDate}</dd>
              </div>

              <div>
                <dt>Duration</dt>
                <dd>{formattedDuration}</dd>
              </div>
            </dl>
          </section>

          <section className="run-details__section">
            <h4>Execution logs</h4>

            <div className="run-details__logs">
              {run.logs.map((log, index) => (
                <p key={`${run.id}-log-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {log}
                </p>
              ))}
            </div>
          </section>

          {run.result && (
            <section className="run-details__section">
              <h4>Result</h4>
              <p className="run-details__result">{run.result}</p>
            </section>
          )}
        </div>
      </aside>
    </div>
  );
};
