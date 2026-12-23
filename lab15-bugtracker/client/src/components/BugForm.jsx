import { useId, useState } from 'react';

function Field({ label, error, children }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': error ? errId : undefined,
      })}
      {error ? (
        <span id={errId} className="error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

const DEFAULT_BUG = {
  title: '',
  description: '',
  severity: 'medium',
  status: 'open',
  assignee: '',
  sprint: 1,
};

export default function BugForm({ initial = DEFAULT_BUG, submitLabel, onSubmit }) {
  const [values, setValues] = useState({ ...DEFAULT_BUG, ...initial });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({
        title: values.title,
        description: values.description,
        severity: values.severity,
        status: values.status,
        assignee: values.assignee,
        sprint: Number(values.sprint),
      });
    } catch (err) {
      setError(err);
      setSaving(false);
    }
  }

  const fe = error?.fieldErrors ?? {};

  return (
    <form className="form card" onSubmit={handleSubmit} noValidate>
      <Field label="Title" error={fe.title}>
        {(props) => (
          <input
            {...props}
            name="title"
            placeholder="Short summary of the bug (5-100 chars)"
            value={values.title}
            onChange={handleChange}
          />
        )}
      </Field>

      <Field label="Description" error={fe.description}>
        {(props) => (
          <textarea
            {...props}
            name="description"
            rows="3"
            placeholder="Steps to reproduce, expected vs actual behavior"
            value={values.description}
            onChange={handleChange}
          />
        )}
      </Field>

      <div className="row4">
        <Field label="Severity" error={fe.severity}>
          {(props) => (
            <select {...props} name="severity" value={values.severity} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          )}
        </Field>

        <Field label="Status" error={fe.status}>
          {(props) => (
            <select {...props} name="status" value={values.status} onChange={handleChange}>
              <option value="open">Open</option>
              <option value="in-progress">In progress</option>
              <option value="resolved">Resolved</option>
            </select>
          )}
        </Field>

        <Field label="Assignee" error={fe.assignee}>
          {(props) => (
            <input
              {...props}
              name="assignee"
              placeholder="e.g. Ayesha Khan"
              value={values.assignee}
              onChange={handleChange}
            />
          )}
        </Field>

        <Field label="Sprint" error={fe.sprint}>
          {(props) => (
            <input
              {...props}
              name="sprint"
              type="number"
              min="1"
              max="52"
              value={values.sprint}
              onChange={handleChange}
            />
          )}
        </Field>
      </div>

      {error && !Object.keys(fe).length ? (
        <p className="error" role="alert">
          {error.message}
        </p>
      ) : null}

      <div className="actions">
        <button className="btn primary" type="submit" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
