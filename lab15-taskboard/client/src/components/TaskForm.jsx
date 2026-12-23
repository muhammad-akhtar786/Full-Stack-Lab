import { useId, useState } from 'react';

// Label + control + server error, correctly linked for screen readers
function Field({ label, error, children }) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': error ? 'true' : undefined, 'aria-describedby': error ? errId : undefined })}
      {error ? <span id={errId} className="error" role="alert">{error}</span> : null}
    </div>
  );
}

const empty = { title: '', description: '', priority: 'medium', status: 'todo', sprint: 1, points: 1 };

// Used for add and edit. The server is the final validator; its field errors are shown here.
export default function TaskForm({ initial = empty, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit({ ...values, sprint: Number(values.sprint), points: Number(values.points) });
    } catch (err) {
      setError(err);
      setSaving(false);
    }
  }

  const fe = error?.fieldErrors ?? {};
  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="Title" error={fe.title}>
        {(p) => <input {...p} name="title" value={values.title} onChange={handleChange} />}
      </Field>
      <Field label="Description" error={fe.description}>
        {(p) => <textarea {...p} name="description" rows="3" value={values.description} onChange={handleChange} />}
      </Field>
      <div className="row3">
        <Field label="Priority">
          {(p) => (
            <select {...p} name="priority" value={values.priority} onChange={handleChange}>
              <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
            </select>
          )}
        </Field>
        <Field label="Status">
          {(p) => (
            <select {...p} name="status" value={values.status} onChange={handleChange}>
              <option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option>
            </select>
          )}
        </Field>
        <Field label="Sprint" error={fe.sprint}>
          {(p) => <input {...p} name="sprint" type="number" min="1" value={values.sprint} onChange={handleChange} />}
        </Field>
        <Field label="Story points" error={fe.points}>
          {(p) => <input {...p} name="points" type="number" min="1" value={values.points} onChange={handleChange} />}
        </Field>
      </div>
      {error && !Object.keys(fe).length ? <p className="error" role="alert">{error.message}</p> : null}
      <button className="btn primary" type="submit" disabled={saving}>{saving ? 'Saving...' : submitLabel}</button>
    </form>
  );
}
