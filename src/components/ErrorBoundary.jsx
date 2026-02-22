import { Component } from 'react';
import styles from './ErrorBoundary.module.css';

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className={styles.container}>
                    <div className={styles.card}>
                        <div className={styles.icon}>⚠️</div>
                        <h2 className={styles.title}>Something went wrong</h2>
                        <p className={styles.message}>
                            {this.state.error?.message || 'An unexpected error occurred'}
                        </p>
                        <button className={styles.retryButton} onClick={this.handleReset}>
                            Try Again
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
