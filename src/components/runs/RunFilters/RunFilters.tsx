
import './RunFilters.css';
import type {
  SortOrder,
  StatusFilter,
} from '../../../hooks/useRunFilters';

type RunFiltersProps = {
  searchQuery: string;
  statusFilter: StatusFilter;
  sortOrder: SortOrder;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onSortChange: (value: SortOrder) => void;
};

export const RunFilters = ({
  searchQuery,
  statusFilter,
  sortOrder,
  onSearchChange,
  onStatusChange,
  onSortChange,
}: RunFiltersProps) => {
  return (
    <div className="run-filters">
      <div className="run-filters__search">
        <label htmlFor="run-search">Search runs</label>
        <input
          id="run-search"
          type="search"
          placeholder="Search by name or repository..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="run-filters__status">
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) =>
            onStatusChange(event.target.value as StatusFilter)
          }
        >
          <option value="all">All statuses</option>
          <option value="queued">Queued</option>
          <option value="running">Running</option>
          <option value="succeeded">Succeeded</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div className="run-filters__sort">
        <label htmlFor="sort-order">Sort by date</label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(event) =>
            onSortChange(event.target.value as SortOrder)
          }
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
    </div>
  );
};
