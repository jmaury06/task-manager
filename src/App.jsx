import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TaskListPage } from './pages/TaskListPage';
import { TaskDetailPage } from './pages/TaskDetailPage';
import { TaskFormPage } from './pages/TaskFormPage';
import './index.css';

function AppLayout() {
    return (
        <div className="app-layout">
            <nav className="app-nav">
                <NavLink to="/" className="app-logo">
                    <span className="logo-icon">✦</span>
                    Task Manager
                </NavLink>
                <NavLink to="/tasks/new" className="nav-new-task">
                    + New
                </NavLink>
            </nav>
            <main className="app-main">
                <Routes>
                    <Route path="/" element={<TaskListPage />} />
                    <Route path="/tasks/new" element={<TaskFormPage />} />
                    <Route path="/tasks/:id" element={<TaskDetailPage />} />
                    <Route path="/tasks/:id/edit" element={<TaskFormPage />} />
                </Routes>
            </main>
            <footer className="app-footer">
                <p>Jairo Maury — FullStack Dev</p>
            </footer>
        </div>
    );
}

export default function App() {
    return (
        <ErrorBoundary>
            <BrowserRouter>
                <TaskProvider>
                    <AppLayout />
                </TaskProvider>
            </BrowserRouter>
        </ErrorBoundary>
    );
}
