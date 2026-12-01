
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const navigationItems = [
  { label: 'Runs', path: '/runs' },
  { label: 'Projects', path: '/projects' },
  { label: 'Devboxes', path: '/devboxes' },
  { label: 'Previews', path: '/previews' },
  { label: 'Snapshots', path: '/snapshots' },
  { label: 'Settings', path: '/settings' },
];

export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <span className="sidebar__logo-mark">R</span>
        <span>Runforge</span>
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        <span className="sidebar__section-label">WORKSPACE</span>

        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar__item ${
                isActive ? 'sidebar__item--active' : ''
              }`
            }
          >
            <span className="sidebar__item-indicator" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footer">
        <span className="sidebar__avatar">S</span>
        <div>
          <strong>Workspace</strong>
          <span>Free plan</span>
        </div>
      </div>
    </aside>
  );
};
