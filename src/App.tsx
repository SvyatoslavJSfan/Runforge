import './App.css'
import { PlaceholderPage } from './pages/PlaceholderPage/PlaceholderPage';

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';

import { AppLayout } from './components/layout/AppLayout';
import { RunsPage } from './pages/RunsPage/RunsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            index
            element={<Navigate to="/runs" replace />}
          />

          <Route path="runs" element={<RunsPage />} />

          <Route
            path="projects"
            element={
              <PlaceholderPage
                title="Projects"
                description="Manage your repositories and development projects."
              />
              }
          />

          <Route
            path="devboxes"
            element={
              <PlaceholderPage
                title="Devboxes"
                description="Manage your development environments."
              />
            }
          />

          <Route
            path="previews"
            element={
              <PlaceholderPage
                title="Previews"
                description="View and manage your application previews."
              />
          }
          />

          <Route
            path="snapshots"
            element={
              <PlaceholderPage
                title="Snapshots"
                description="Browse saved snapshots of your development environments."
              />
          }
          />

          <Route
            path="settings"
            element={
              <PlaceholderPage
                title="Settings"
                description="Configure your workspace preferences."
            />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/runs" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
