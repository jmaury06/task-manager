import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import { TaskListPage } from '../pages/TaskListPage';
import { describe, it, expect, vi } from 'vitest';

const MOCK_STATES = [
    { name: 'new' },
    { name: 'active' },
    { name: 'resolved' },
    { name: 'closed' },
];

function buildMockTasks(count) {
    return Array.from({ length: count }, (_, i) => ({
        id: `task-${i + 1}`,
        title: `Task ${i + 1}`,
        description: `Description for task ${i + 1}`,
        dueDate: `2024-01-${String(i + 10).padStart(2, '0')}`,
        completed: i % 3 === 0,
        stateHistory: [
            { state: 'new', date: '2024-01-01' },
            { state: i % 2 === 0 ? 'active' : 'new', date: '2024-01-05' },
        ],
        notes: [`Note for task ${i + 1}`],
    }));
}

function renderWithProviders(ui, { providerProps } = {}) {
    const defaultProps = {
        tasks: buildMockTasks(6),
        states: MOCK_STATES,
        loading: false,
        error: null,
        addTask: vi.fn(),
        editTask: vi.fn(),
        removeTask: vi.fn(),
        toggleComplete: vi.fn(),
        clearError: vi.fn(),
        getById: vi.fn(),
    };

    const value = { ...defaultProps, ...providerProps };

    return render(
        <BrowserRouter>
            <TaskContext.Provider value={value}>
                {ui}
            </TaskContext.Provider>
        </BrowserRouter>
    );
}

describe('TaskListPage', () => {
    it('renders the task list heading', () => {
        renderWithProviders(<TaskListPage />);
        expect(screen.getByText('Tasks')).toBeInTheDocument();
    });

    it('displays exactly 5 tasks on the first page', () => {
        renderWithProviders(<TaskListPage />);
        const taskHeadings = screen.getAllByRole('heading', { level: 3 });
        expect(taskHeadings).toHaveLength(5);
    });

    it('shows the total task count', () => {
        renderWithProviders(<TaskListPage />);
        expect(screen.getByText(/6 tasks/i)).toBeInTheDocument();
    });

    it('renders pagination controls when there are more than 5 tasks', () => {
        renderWithProviders(<TaskListPage />);
        expect(screen.getByLabelText('Task list pagination')).toBeInTheDocument();
        expect(screen.getByLabelText('Page 1')).toBeInTheDocument();
        expect(screen.getByLabelText('Page 2')).toBeInTheDocument();
    });

    it('navigates to the second page and shows the remaining task', () => {
        renderWithProviders(<TaskListPage />);
        fireEvent.click(screen.getByLabelText('Page 2'));
        const headings = screen.getAllByRole('heading', { level: 3 });
        expect(headings).toHaveLength(1);
    });

    it('filters tasks by active state', () => {
        renderWithProviders(<TaskListPage />);
        fireEvent.click(screen.getByText('Active'));
        const headings = screen.getAllByRole('heading', { level: 3 });
        expect(headings.length).toBeLessThan(6);
        expect(headings.length).toBeGreaterThan(0);
    });

    it('shows empty state when filter yields no results', () => {
        renderWithProviders(<TaskListPage />);
        fireEvent.click(screen.getByText('Closed'));
        expect(screen.getByText(/No tasks found/i)).toBeInTheDocument();
    });

    it('calls toggleComplete when checkbox is clicked', () => {
        const toggleComplete = vi.fn();
        renderWithProviders(<TaskListPage />, {
            providerProps: { toggleComplete },
        });

        const checkboxes = screen.getAllByRole('checkbox');
        fireEvent.click(checkboxes[0]);
        expect(toggleComplete).toHaveBeenCalledWith('task-1');
    });

    it('displays loading spinner when data is loading', () => {
        renderWithProviders(<TaskListPage />, {
            providerProps: { loading: true },
        });

        expect(screen.queryByText('Tasks')).not.toBeInTheDocument();
    });
});
