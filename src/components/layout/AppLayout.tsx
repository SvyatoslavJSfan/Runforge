
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar/Sidebar';

export const AppLayout = () => {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
};
