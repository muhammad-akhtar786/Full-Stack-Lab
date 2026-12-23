export const STATUSES = ['todo', 'in-progress', 'done'];
export const PRIORITIES = ['low', 'medium', 'high'];

// Returns { errors, value }. `partial` allows PATCH with only some fields.
export function validateTask(body, { partial = false } = {}) {
  const errors = {};
  const value = {};
  const has = (k) => body[k] !== undefined;

  if (!partial || has('title')) {
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (title.length < 3 || title.length > 100) errors.title = 'title must be 3-100 characters';
    else value.title = title;
  }
  if (has('description')) {
    if (typeof body.description !== 'string' || body.description.length > 300) errors.description = 'description must be a string of at most 300 characters';
    else value.description = body.description.trim();
  }
  if (has('status')) {
    if (!STATUSES.includes(body.status)) errors.status = `status must be one of: ${STATUSES.join(', ')}`;
    else value.status = body.status;
  }
  if (has('priority')) {
    if (!PRIORITIES.includes(body.priority)) errors.priority = `priority must be one of: ${PRIORITIES.join(', ')}`;
    else value.priority = body.priority;
  }
  if (has('sprint')) {
    const n = Number(body.sprint);
    if (!Number.isInteger(n) || n < 1 || n > 52) errors.sprint = 'sprint must be a whole number from 1 to 52';
    else value.sprint = n;
  }
  if (has('points')) {
    const n = Number(body.points);
    if (!Number.isInteger(n) || n < 1 || n > 21) errors.points = 'points must be a whole number from 1 to 21';
    else value.points = n;
  }
  return { errors, value };
}
