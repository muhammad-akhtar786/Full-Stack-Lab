
export function createStore() {
  const now = () => new Date().toISOString();
  const seed = [
    ['Design database schema', 'todo', 'high', 1, 5],
    ['Set up GitHub repository', 'done', 'medium', 1, 2],
    ['Create login page', 'in-progress', 'high', 1, 5],
    ['Write README', 'todo', 'low', 1, 1],
    ['Add task filters', 'todo', 'medium', 2, 3],
    ['Configure CI pipeline', 'in-progress', 'high', 2, 3],
  ];
  let tasks = seed.map(([title, status, priority, sprint, points], i) => ({
    id: String(i + 1), title, description: '', status, priority, sprint, points, createdAt: now(),
  }));
  let nextId = tasks.length + 1;

  return {
    list: () => tasks,
    get: (id) => tasks.find((t) => t.id === id),
    create(data) {
      const task = { description: '', status: 'todo', priority: 'medium', sprint: 1, points: 1, ...data, id: String(nextId++), createdAt: now() };
      tasks.push(task);
      return task;
    },
    update(id, changes) {
      const t = tasks.find((x) => x.id === id);
      if (!t) return undefined;
      Object.assign(t, changes);
      return t;
    },
    remove(id) {
      const before = tasks.length;
      tasks = tasks.filter((t) => t.id !== id);
      return tasks.length < before;
    },
  };
}
