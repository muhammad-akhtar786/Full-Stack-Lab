export const TASKS_STORAGE_KEY = 'planner_tasks';

export function tasksReducer(state, action) {
  switch (action.type) {
    case 'add':
      return [action.payload, ...state];
    case 'toggle':
      return state.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task,
      );
    case 'remove':
      return state.filter((task) => task.id !== action.payload);
    case 'edit':
      return state.map((task) =>
        task.id === action.payload.id
          ? {
              ...task,
              title: action.payload.title,
              priority: action.payload.priority,
            }
          : task,
      );
    case 'clearCompleted':
      return state.filter((task) => !task.done);
    default:
      throw new Error(`Unknown tasks action: ${action.type}`);
  }
}
