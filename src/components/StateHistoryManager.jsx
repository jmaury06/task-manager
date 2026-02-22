import { useState } from 'react';
import styles from './StateHistoryManager.module.css';

export function StateHistoryManager({ stateHistory, availableStates, onChange }) {
    const [selectedState, setSelectedState] = useState('');

    const addStateEntry = () => {
        if (!selectedState) return;
        const entry = {
            state: selectedState,
            date: new Date().toISOString().split('T')[0],
        };
        onChange([...stateHistory, entry]);
        setSelectedState('');
    };

    const removeEntry = (index) => {
        if (stateHistory.length <= 1) return;
        onChange(stateHistory.filter((_, i) => i !== index));
    };

    return (
        <div className={styles.container}>
            <label className={styles.label}>State History</label>

            <div className={styles.timeline}>
                {stateHistory.map((entry, index) => (
                    <div key={index} className={styles.entry}>
                        <div className={styles.dot}></div>
                        <div className={styles.entryContent}>
                            <span className={`${styles.stateName} ${styles[`state_${entry.state}`]}`}>
                                {entry.state}
                            </span>
                            <span className={styles.stateDate}>{entry.date}</span>
                        </div>
                        {stateHistory.length > 1 && (
                            <button
                                type="button"
                                className={styles.removeEntry}
                                onClick={() => removeEntry(index)}
                                aria-label={`Remove ${entry.state} state`}
                            >
                                ×
                            </button>
                        )}
                    </div>
                ))}
            </div>

            <div className={styles.addRow}>
                <select
                    className={styles.stateSelect}
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                >
                    <option value="">Select state...</option>
                    {availableStates.map((s) => (
                        <option key={s.name} value={s.name}>
                            {s.name.charAt(0).toUpperCase() + s.name.slice(1)}
                        </option>
                    ))}
                </select>
                <button
                    type="button"
                    className={styles.addButton}
                    onClick={addStateEntry}
                    disabled={!selectedState}
                >
                    Add State
                </button>
            </div>
        </div>
    );
}
