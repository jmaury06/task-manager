import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../hooks/useTaskContext';
import { TaskCard } from '../components/TaskCard';
import { Pagination } from '../components/Pagination';
import { StatusFilter } from '../components/StatusFilter';
import { Toast } from '../components/Toast';
import styles from './TaskListPage.module.css';

const TASKS_PER_PAGE = 5;

export function TaskListPage() {
    const { tasks, states, loading, removeTask, toggleComplete } = useTaskContext();
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [activeFilter, setActiveFilter] = useState('all');
    const [toast, setToast] = useState(null);

    const filteredTasks = useMemo(() => {
        if (activeFilter === 'all') return tasks;
        return tasks.filter((task) => {
            const lastState = task.stateHistory?.[task.stateHistory.length - 1];
            return lastState?.state === activeFilter;
        });
    }, [tasks, activeFilter]);

    const totalPages = useMemo(
        () => Math.ceil(filteredTasks.length / TASKS_PER_PAGE),
        [filteredTasks.length]
    );

    const paginatedTasks = useMemo(() => {
        const start = (currentPage - 1) * TASKS_PER_PAGE;
        return filteredTasks.slice(start, start + TASKS_PER_PAGE);
    }, [filteredTasks, currentPage]);

    const handleFilterChange = useCallback((filter) => {
        setActiveFilter(filter);
        setCurrentPage(1);
    }, []);

    const handleDelete = useCallback(
        (id) => {
            try {
                removeTask(id);
                setToast({ message: 'Task deleted successfully', type: 'success' });
            } catch {
                setToast({ message: 'Failed to delete task', type: 'error' });
            }
        },
        [removeTask]
    );

    const handleToggle = useCallback(
        (id) => {
            try {
                toggleComplete(id);
            } catch {
                setToast({ message: 'Failed to update task', type: 'error' });
            }
        },
        [toggleComplete]
    );

    if (loading) {
        return (
            <div className={styles.loaderContainer}>
                <div className={styles.loader}></div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Tasks</h1>
                    <p className={styles.subtitle}>
                        {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
                        {activeFilter !== 'all' && ` · ${activeFilter}`}
                    </p>
                </div>
                <button className={styles.addButton} onClick={() => navigate('/tasks/new')}>
                    <span className={styles.addIcon}>+</span>
                    New Task
                </button>
            </header>

            <StatusFilter
                states={states}
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
            />

            {paginatedTasks.length === 0 ? (
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>📋</div>
                    <h3>No tasks found</h3>
                    <p>
                        {activeFilter !== 'all'
                            ? `No tasks with "${activeFilter}" status`
                            : 'Create your first task to get started'}
                    </p>
                </div>
            ) : (
                <div className={styles.taskGrid}>
                    {paginatedTasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onToggleComplete={handleToggle}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}
