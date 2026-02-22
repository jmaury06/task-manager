import { useParams, useNavigate } from 'react-router-dom';
import { useTaskContext } from '../hooks/useTaskContext';
import { useState } from 'react';
import { Toast } from '../components/Toast';
import styles from './TaskDetailPage.module.css';

export function TaskDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getById, removeTask, toggleComplete } = useTaskContext();
    const [toast, setToast] = useState(null);

    const task = getById(id);

    if (!task) {
        return (
            <div className={styles.notFound}>
                <div className={styles.notFoundIcon}>🔍</div>
                <h2>Task Not Found</h2>
                <p>The task you're looking for doesn't exist or has been deleted.</p>
                <button className={styles.backButton} onClick={() => navigate('/')}>
                    ← Back to Tasks
                </button>
            </div>
        );
    }

    const lastState = task.stateHistory?.[task.stateHistory.length - 1];

    const handleDelete = () => {
        if (window.confirm(`Delete "${task.title}"?`)) {
            try {
                removeTask(task.id);
                navigate('/');
            } catch {
                setToast({ message: 'Failed to delete task', type: 'error' });
            }
        }
    };

    const handleToggle = () => {
        try {
            toggleComplete(task.id);
        } catch {
            setToast({ message: 'Failed to update task', type: 'error' });
        }
    };

    return (
        <div className={styles.page}>
            <button className={styles.backLink} onClick={() => navigate('/')}>
                ← Back to Tasks
            </button>

            <article className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.titleArea}>
                        <h1 className={styles.title}>{task.title}</h1>
                        {lastState && (
                            <span className={`${styles.badge} ${styles[`badge_${lastState.state}`]}`}>
                                {lastState.state}
                            </span>
                        )}
                    </div>
                    <div className={styles.statusRow}>
                        <span className={`${styles.completionBadge} ${task.completed ? styles.done : styles.pending}`}>
                            {task.completed ? '✓ Completed' : '○ Pending'}
                        </span>
                        <span className={styles.dueDate}>Due: {task.dueDate}</span>
                    </div>
                </div>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Description</h2>
                    <p className={styles.description}>{task.description}</p>
                </section>

                {task.notes?.length > 0 && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Notes</h2>
                        <ul className={styles.noteList}>
                            {task.notes.map((note, i) => (
                                <li key={i} className={styles.noteItem}>{note}</li>
                            ))}
                        </ul>
                    </section>
                )}

                {task.stateHistory?.length > 0 && (
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>State History</h2>
                        <div className={styles.timeline}>
                            {task.stateHistory.map((entry, i) => (
                                <div key={i} className={styles.timelineEntry}>
                                    <div className={styles.dot}></div>
                                    <div className={styles.entryInfo}>
                                        <span className={`${styles.entryState} ${styles[`state_${entry.state}`]}`}>
                                            {entry.state}
                                        </span>
                                        <span className={styles.entryDate}>{entry.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className={styles.actions}>
                    <button className={styles.toggleButton} onClick={handleToggle}>
                        {task.completed ? 'Mark as Pending' : 'Mark as Completed'}
                    </button>
                    <button className={styles.editButton} onClick={() => navigate(`/tasks/${task.id}/edit`)}>
                        Edit Task
                    </button>
                    <button className={styles.deleteButton} onClick={handleDelete}>
                        Delete Task
                    </button>
                </div>
            </article>

            {toast && (
                <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
            )}
        </div>
    );
}
