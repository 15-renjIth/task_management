import { Navigate, Route, Routes } from 'react-router-dom';
import { TaskProvider } from './context/TaskProvider.jsx';
import { AppLayout } from './components/layout/AppLayout.jsx';
import LoginPage from './components/auth/LoginPage.jsx';
import Dashboard from './components/pages/Dashboard.jsx';
import Tasks from './components/pages/Tasks.jsx';
import Analytics from './components/pages/Analytics.jsx';
import Team from './components/pages/Team.jsx';

export default function App() {
  return (
    <TaskProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/team" element={<Team />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </TaskProvider>
  );
}
