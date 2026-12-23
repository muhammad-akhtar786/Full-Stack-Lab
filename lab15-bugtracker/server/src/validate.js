export const SEVERITIES = ['low', 'medium', 'high', 'critical'];
export const STATUSES = ['open', 'in-progress', 'resolved'];

/**
 * Validates bug payload for POST/PUT (full) or PATCH (partial).
 * Returns { errors, value }.
 */
export function validateBug(body, { partial = false } = {}) {
  const errors = {};
  const value = {};
  const has = (k) => body[k] !== undefined;

  if (!partial || has('title')) {
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (title.length < 5 || title.length > 100) {
      errors.title = 'title must be 5-100 characters';
    } else {
      value.title = title;
    }
  }

  if (has('description')) {
    if (typeof body.description !== 'string' || body.description.length > 500) {
      errors.description = 'description must be a string of at most 500 characters';
    } else {
      value.description = body.description.trim();
    }
  }

  if (has('severity')) {
    if (!SEVERITIES.includes(body.severity)) {
      errors.severity = `severity must be one of: ${SEVERITIES.join(', ')}`;
    } else {
      value.severity = body.severity;
    }
  }

  if (has('status')) {
    if (!STATUSES.includes(body.status)) {
      errors.status = `status must be one of: ${STATUSES.join(', ')}`;
    } else {
      value.status = body.status;
    }
  }

  if (has('assignee')) {
    if (typeof body.assignee !== 'string' || body.assignee.trim().length > 60) {
      errors.assignee = 'assignee must be a string of at most 60 characters';
    } else {
      value.assignee = body.assignee.trim() || 'Unassigned';
    }
  }

  if (has('sprint')) {
    const sprint = Number(body.sprint);
    if (!Number.isInteger(sprint) || sprint < 1 || sprint > 52) {
      errors.sprint = 'sprint must be a whole number from 1 to 52';
    } else {
      value.sprint = sprint;
    }
  }

  return { errors, value };
}
