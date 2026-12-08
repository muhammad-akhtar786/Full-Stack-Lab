const PRIORITIES = ['low', 'medium', 'high'];
const SUBJECTS = [
  'React Hooks',
  'Context API',
  'JavaScript Closures',
  'CSS Grid',
  'REST APIs',
  'SQL Queries',
  'Data Structures',
  'Algorithms',
  'TypeScript Basics',
  'Testing',
];

export const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

export function generateTasks(count = 5000) {
  const list = [];
  for (let i = 1; i <= count; i += 1) {
    const subject = SUBJECTS[i % SUBJECTS.length];
    const priority = PRIORITIES[i % PRIORITIES.length];
    list.push({
      id: `fake-${i}`,
      title: `${subject} — Study Unit #${i}`,
      priority,
      done: i % 5 === 0,
      createdAt: new Date(Date.now() - i * 60000).toISOString(),
    });
  }
  return list;
}
