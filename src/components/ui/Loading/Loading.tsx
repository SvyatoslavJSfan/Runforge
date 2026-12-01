import './Loading.css';

export const Loading = () => {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden="true" />
      <span>Loading runs...</span>
    </div>
  );
};
