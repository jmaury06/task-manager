import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './TaskCard.module.css';

function TaskCardInner({ task, onToggleComplete, onDelete }) {
    const navigate = useNavigate();
    const lastState = task.stateHistory?.[task.stateHistory.length - 1];

    const handleDelete = (e) => {
        e.stopPropagation();
        if (window.confirm(`Delete "${task.title}"?`)) {
            onDelete(task.id);
        }
    };

    const handleToggle = (e) => {
        e.stopPropagation();
        onToggleComplete(task.id);
    };

    return (
        <article
            className={`${styles.card} ${task.completed ? styles.completed : ''}`}
            onClick={() => navigate(`/tasks/${task.id}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate(`/tasks/${task.id}`)}
        >
            <div className={styles.header}>
                <div className={styles.titleRow}>
                    <label className={styles.checkbox} onClick={(e) => e.stopPropagation()}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={handleToggle}
                            aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}
                        />
                        <span className={styles.checkmark}></span>
                    </label>
                    <h3 className={styles.title}>{task.title}</h3>
                </div>
                {lastState && (
                    <span className={`${styles.badge} ${styles[`badge_${lastState.state}`]}`}>
                        {lastState.state}
                    </span>
                )}
            </div>

            <p className={styles.description}>{task.description}</p>

            <div className={styles.meta}>
                <span className={styles.dueDate}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {task.dueDate}
                </span>
                {task.notes?.length > 0 && (
                    <span className={styles.noteCount}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        {task.notes.length} {task.notes.length === 1 ? 'note' : 'notes'}
                    </span>
                )}
            </div>

            {task.notes?.length > 0 && (
                <ul className={styles.noteList}>
                    {task.notes.slice(0, 2).map((note, i) => (
                        <li key={i} className={styles.noteItem}>{note}</li>
                    ))}
                    {task.notes.length > 2 && (
                        <li className={styles.noteMore}>+{task.notes.length - 2} more</li>
                    )}
                </ul>
            )}

            <div className={styles.actions}>
                <button
                    className={styles.editButton}
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tasks/${task.id}/edit`);
                    }}
                    aria-label={`Edit "${task.title}"`}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    Edit
                </button>
                <button
                    className={styles.deleteButton}
                    onClick={handleDelete}
                    aria-label={`Delete "${task.title}"`}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Delete
                </button>
            </div>
        </article>
    );
}

export const TaskCard = memo(TaskCardInner);
