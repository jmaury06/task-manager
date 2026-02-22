import { createContext, useReducer, useEffect, useCallback } from 'react';
import * as taskService from '../services/taskService';

export const TaskContext = createContext(null);

const ACTIONS = {
    SET_TASKS: 'SET_TASKS',
    SET_LOADING: 'SET_LOADING',
    SET_ERROR: 'SET_ERROR',
    CLEAR_ERROR: 'CLEAR_ERROR',
    ADD_TASK: 'ADD_TASK',
    UPDATE_TASK: 'UPDATE_TASK',
    DELETE_TASK: 'DELETE_TASK',
    TOGGLE_COMPLETE: 'TOGGLE_COMPLETE',
};

function taskReducer(state, action) {
    switch (action.type) {
        case ACTIONS.SET_LOADING:
            return { ...state, loading: action.payload };
        case ACTIONS.SET_ERROR:
            return { ...state, error: action.payload, loading: false };
        case ACTIONS.CLEAR_ERROR:
            return { ...state, error: null };
        case ACTIONS.SET_TASKS:
            return { ...state, tasks: action.payload, loading: false };
        case ACTIONS.ADD_TASK:
            return { ...state, tasks: [...state.tasks, action.payload] };
        case ACTIONS.UPDATE_TASK:
            return {
                ...state,
                tasks: state.tasks.map((t) =>
                    t.id === action.payload.id ? action.payload : t
                ),
            };
        case ACTIONS.DELETE_TASK:
            return {
                ...state,
                tasks: state.tasks.filter((t) => t.id !== action.payload),
            };
        case ACTIONS.TOGGLE_COMPLETE:
            return {
                ...state,
                tasks: state.tasks.map((t) =>
                    t.id === action.payload
                        ? { ...t, completed: !t.completed }
                        : t
                ),
            };
        default:
            return state;
    }
}

const initialState = {
    tasks: [],
    loading: true,
    error: null,
};

export function TaskProvider({ children }) {
    const [state, dispatch] = useReducer(taskReducer, initialState);
    const states = taskService.getStates();

    useEffect(() => {
        try {
            dispatch({ type: ACTIONS.SET_LOADING, payload: true });
            const tasks = taskService.loadTasks();
            dispatch({ type: ACTIONS.SET_TASKS, payload: tasks });
        } catch (err) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
        }
    }, []);

    const addTask = useCallback((taskData) => {
        try {
            const created = taskService.createTask(taskData);
            dispatch({ type: ACTIONS.ADD_TASK, payload: created });
            return created;
        } catch (err) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
            throw err;
        }
    }, []);

    const editTask = useCallback((id, taskData) => {
        try {
            const updated = taskService.updateTask(id, taskData);
            dispatch({ type: ACTIONS.UPDATE_TASK, payload: updated });
            return updated;
        } catch (err) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
            throw err;
        }
    }, []);

    const removeTask = useCallback((id) => {
        try {
            taskService.deleteTask(id);
            dispatch({ type: ACTIONS.DELETE_TASK, payload: id });
        } catch (err) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
            throw err;
        }
    }, []);

    const toggleComplete = useCallback((id) => {
        try {
            taskService.toggleTaskComplete(id);
            dispatch({ type: ACTIONS.TOGGLE_COMPLETE, payload: id });
        } catch (err) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: err.message });
            throw err;
        }
    }, []);

    const clearError = useCallback(() => {
        dispatch({ type: ACTIONS.CLEAR_ERROR });
    }, []);

    const getById = useCallback(
        (id) => state.tasks.find((t) => t.id === id) || null,
        [state.tasks]
    );

    const value = {
        tasks: state.tasks,
        states,
        loading: state.loading,
        error: state.error,
        addTask,
        editTask,
        removeTask,
        toggleComplete,
        clearError,
        getById,
    };

    return (
        <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
    );
}
