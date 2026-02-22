import { useState, useEffect, useCallback } from 'react';
import styles from './Toast.module.css';

export function Toast({ message, type = 'success', duration = 3000, onClose }) {
    const [visible, setVisible] = useState(true);

    const handleClose = useCallback(() => {
        setVisible(false);
        setTimeout(onClose, 300);
    }, [onClose]);

    useEffect(() => {
        const timer = setTimeout(handleClose, duration);
        return () => clearTimeout(timer);
    }, [duration, handleClose]);

    return (
        <div className={`${styles.toast} ${styles[type]} ${visible ? styles.enter : styles.exit}`}>
            <span className={styles.icon}>
                {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
            </span>
            <p className={styles.message}>{message}</p>
            <button className={styles.close} onClick={handleClose} aria-label="Close notification">
                ×
            </button>
        </div>
    );
}
