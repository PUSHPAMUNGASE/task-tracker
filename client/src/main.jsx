import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import AuthPage from './pages/AuthPage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import './styles.css';

function App() {
  const { user } = useAuth();
  const guest = (mode) => (user ? <Navigate to="/" replace /> : <AuthPage key={mode} mode={mode} />);
  return (
    <Routes>
      <Route path="/login" element={guest('login')} />
      <Route path="/register" element={guest('register')} />
      <Route path="/" element={user ? <TasksPage /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter><AuthProvider><App /></AuthProvider></BrowserRouter>,
);
