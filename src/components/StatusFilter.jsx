import styles from './StatusFilter.module.css';

export function StatusFilter({ states, activeFilter, onFilterChange }) {
    const filters = [{ name: 'all' }, ...states];

    return (
        <div className={styles.filterGroup} role="group" aria-label="Filter tasks by state">
            {filters.map((s) => (
                <button
                    key={s.name}
                    className={`${styles.filterButton} ${activeFilter === s.name ? styles.active : ''}`}
                    onClick={() => onFilterChange(s.name)}
                >
                    {s.name.charAt(0).toUpperCase() + s.name.slice(1)}
                </button>
            ))}
        </div>
    );
}
