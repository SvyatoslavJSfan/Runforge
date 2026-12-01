import './Header.css';

type HeaderProps = {
  runCount: number;
};

export const Header = ({ runCount }: HeaderProps) => {
  return (
    <header className="page-header">
      <div>
        <div className="page-header__breadcrumb">
          Workspace / Runs
        </div>
        <h1>Runs</h1>
        <p>Monitor and manage your AI agent runs.</p>
      </div>

      <div className="page-header__count">
        <span>All runs</span>
        <strong>{runCount}</strong>
      </div>
    </header>
  );
};
