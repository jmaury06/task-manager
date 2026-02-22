import seedData from '../assets/db.json';

const STORAGE_KEY = 'taskManager_tasks';
const STATES_KEY = 'taskManager_states';

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function seedIfEmpty() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return;

    const tasksWithIds = seedData.tasks.map((task) => ({
        ...task,
        id: generateId(),
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksWithIds));
    localStorage.setItem(STATES_KEY, JSON.stringify(seedData.states));
}

export function loadTasks() {
    seedIfEmpty();
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getStates() {
    seedIfEmpty();
    const raw = localStorage.getItem(STATES_KEY);
    return raw ? JSON.parse(raw) : seedData.states;
}

export function getTaskById(id) {
    const tasks = loadTasks();
    return tasks.find((t) => t.id === id) || null;
}

export function createTask(taskData) {
    const tasks = loadTasks();
    const newTask = {
        ...taskData,
        id: generateId(),
        completed: false,
        stateHistory: [{ state: 'new', date: new Date().toISOString().split('T')[0] }],
        notes: taskData.notes?.filter(Boolean) || [],
    };
    const updated = [...tasks, newTask];
    saveTasks(updated);
    return newTask;
}

export function updateTask(id, taskData) {
    const tasks = loadTasks();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new Error(`Task with id ${id} not found`);

    const updatedTask = { ...tasks[index], ...taskData };
    tasks[index] = updatedTask;
    saveTasks(tasks);
    return updatedTask;
}

export function deleteTask(id) {
    const tasks = loadTasks();
    const filtered = tasks.filter((t) => t.id !== id);
    if (filtered.length === tasks.length) throw new Error(`Task with id ${id} not found`);
    saveTasks(filtered);
}

export function toggleTaskComplete(id) {
    const tasks = loadTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) throw new Error(`Task with id ${id} not found`);
    task.completed = !task.completed;
    saveTasks(tasks);
    return task;
}
