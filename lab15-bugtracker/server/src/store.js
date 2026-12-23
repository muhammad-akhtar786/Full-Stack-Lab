export function createBugStore() {
  const now = () => new Date().toISOString();
  const seed = [
    [
      'Login form crashes on empty password submit',
      'Submitting empty password throws unhandled TypeError in auth handler.',
      'critical',
      'open',
      'Ayesha Khan',
      1,
    ],
    [
      'Navbar active state stays highlighted on sub-routes',
      'NavLink for /bugs needs the end prop so /bugs/new does not highlight it.',
      'low',
      'resolved',
      'Bilal Ahmed',
      1,
    ],
    [
      'Search filter flickers during rapid typing',
      'Older fetch responses overwrite newer filter results without AbortController.',
      'high',
      'in-progress',
      'Sara Tariq',
      1,
    ],
    [
      'CSV export omits UTF-8 BOM header',
      'Excel shows garbled characters for non-ASCII reporter names.',
      'medium',
      'open',
      'Hamza Raza',
      1,
    ],
    [
      'Sprint dropdown resets after status PATCH',
      'Moving a ticket on sprint 2 should preserve selected sprint query param.',
      'high',
      'in-progress',
      'Ayesha Khan',
      2,
    ],
    [
      '404 error page returns HTML instead of JSON on /api',
      'Unknown /api endpoints should always respond with JSON error objects.',
      'medium',
      'resolved',
      'Bilal Ahmed',
      2,
    ],
  ];

  let bugs = seed.map(([title, description, severity, status, assignee, sprint], idx) => ({
    id: String(idx + 1),
    title,
    description,
    severity,
    status,
    assignee,
    sprint,
    createdAt: now(),
  }));
  let nextId = bugs.length + 1;

  return {
    list: () => bugs,
    get: (id) => bugs.find((b) => b.id === id),
    create(data) {
      const bug = {
        description: '',
        severity: 'medium',
        status: 'open',
        assignee: 'Unassigned',
        sprint: 1,
        ...data,
        id: String(nextId++),
        createdAt: now(),
      };
      bugs.push(bug);
      return bug;
    },
    update(id, changes) {
      const bug = bugs.find((b) => b.id === id);
      if (!bug) return undefined;
      Object.assign(bug, changes);
      return bug;
    },
    remove(id) {
      const before = bugs.length;
      bugs = bugs.filter((b) => b.id !== id);
      return bugs.length < before;
    },
  };
}
