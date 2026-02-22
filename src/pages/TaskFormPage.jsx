import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTaskContext } from '../hooks/useTaskContext';
import { NoteFieldList } from '../components/NoteFieldList';
import { StateHistoryManager } from '../components/StateHistoryManager';
import { Toast } from '../components/Toast';
import styles from './TaskFormPage.module.css';

const EMPTY_FORM = {
    title: '',
    description: '',
    dueDate: '',
    notes: [''],
    stateHistory: [{ state: 'new', date: new Date().toISOString().split('T')[0] }],
};

function validateForm(formData) {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.dueDate) errors.dueDate = 'Due date is required';
    if (!formData.notes.some((n) => n.trim())) errors.notes = 'At least one note is required';
    return errors;
}

export function TaskFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getById, addTask, editTask, states } = useTaskContext();
    const isEditing = Boolean(id);
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (isEditing) {
            const task = getById(id);
            if (task) {
                setFormData({
                    title: task.title,
                    description: task.description,
                    dueDate: task.dueDate,
                    notes: task.notes?.length > 0 ? [...task.notes] : [''],
                    stateHistory: task.stateHistory ? [...task.stateHistory] : EMPTY_FORM.stateHistory,
                });
            } else {
                navigate('/');
            }
        }
    }, [id, isEditing, getById, navigate]);

    const handleFieldChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[field];
                return next;
            });
        }
    };

    const handleNotesChange = (notes) => {
        setFormData((prev) => ({ ...prev, notes }));
        if (errors.notes && notes.some((n) => n.trim())) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next.notes;
                return next;
            });
        }
    };

    const handleStateHistoryChange = (stateHistory) => {
        setFormData((prev) => ({ ...prev, stateHistory }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const cleanData = {
                ...formData,
                notes: formData.notes.filter(Boolean),
            };

            if (isEditing) {
                editTask(id, cleanData);
                setToast({ message: 'Task updated successfully', type: 'success' });
            } else {
                addTask(cleanData);
                setToast({ message: 'Task created successfully', type: 'success' });
            }

            setTimeout(() => navigate('/'), 600);
        } catch {
            setToast({ message: 'Failed to save task', type: 'error' });
        }
    };

    return (
        <div className={styles.page}>
            <button className={styles.backLink} onClick={() => navigate('/')}>
                ← Back to Tasks
            </button>

            <div className={styles.formCard}>
                <h1 className={styles.title}>
                    {isEditing ? 'Edit Task' : 'New Task'}
                </h1>

                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                    <div className={styles.fieldGroup}>
                        <label className={styles.label} htmlFor="task-title">Title</label>
                        <input
                            id="task-title"
                            type="text"
                            className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
                            value={formData.title}
                            onChange={handleFieldChange('title')}
                            placeholder="Enter task title"
                        />
                        {errors.title && <p className={styles.errorText}>{errors.title}</p>}
                    </div>

                    <div className={styles.fieldGroup}>
                        <label className={styles.label} htmlFor="task-description">Description</label>
                        <textarea
                            id="task-description"
                            className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
                            value={formData.description}
                            onChange={handleFieldChange('description')}
                            placeholder="Describe the task"
                            rows={4}
                        />
                        {errors.description && <p className={styles.errorText}>{errors.description}</p>}
                    </div>

                    <div className={styles.fieldGroup}>
                        <label className={styles.label} htmlFor="task-duedate">Due Date</label>
                        <input
                            id="task-duedate"
                            type="date"
                            className={`${styles.input} ${errors.dueDate ? styles.inputError : ''}`}
                            value={formData.dueDate}
                            onChange={handleFieldChange('dueDate')}
                        />
                        {errors.dueDate && <p className={styles.errorText}>{errors.dueDate}</p>}
                    </div>

                    <NoteFieldList
                        notes={formData.notes}
                        onChange={handleNotesChange}
                        error={errors.notes}
                    />

                    <StateHistoryManager
                        stateHistory={formData.stateHistory}
                        availableStates={states}
                        onChange={handleStateHistoryChange}
                    />

                    <div className={styles.formActions}>
                        <button type="button" className={styles.cancelButton} onClick={() => navigate('/')}>
                            Cancel
                        </button>
                        <button type="submit" className={styles.submitButton}>
                            {isEditing ? 'Save Changes' : 'Create Task'}
                        </button>
                    </div>
                </form>
            </div>

            {toast && (
                <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
            )}
        </div>
    );
}
