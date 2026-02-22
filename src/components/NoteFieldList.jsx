import styles from './NoteFieldList.module.css';

export function NoteFieldList({ notes, onChange, error }) {
    const handleNoteChange = (index, value) => {
        const updated = notes.map((n, i) => (i === index ? value : n));
        onChange(updated);
    };

    const addNote = () => {
        onChange([...notes, '']);
    };

    const removeNote = (index) => {
        if (notes.length <= 1) return;
        const updated = notes.filter((_, i) => i !== index);
        onChange(updated);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <label className={styles.label}>Notes</label>
                <button type="button" className={styles.addButton} onClick={addNote}>
                    + Add Note
                </button>
            </div>

            <div className={styles.noteFields}>
                {notes.map((note, index) => (
                    <div key={index} className={styles.noteRow}>
                        <input
                            type="text"
                            className={`${styles.noteInput} ${error && index === 0 && !note.trim() ? styles.inputError : ''}`}
                            value={note}
                            onChange={(e) => handleNoteChange(index, e.target.value)}
                            placeholder={`Note ${index + 1}${index === 0 ? ' (required)' : ''}`}
                        />
                        {notes.length > 1 && (
                            <button
                                type="button"
                                className={styles.removeButton}
                                onClick={() => removeNote(index)}
                                aria-label={`Remove note ${index + 1}`}
                            >
                                ×
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {error && <p className={styles.errorText}>{error}</p>}
        </div>
    );
}
