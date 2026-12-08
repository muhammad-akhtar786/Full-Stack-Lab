import { useState } from 'react';

// "Controlled" inputs: React state is the single source of truth for each value
function ControlledForm() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('student');
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault(); // do not reload the page
    setSubmitted({ name, role, agree });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:{' '}
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <br />

      <label>
        Role:{' '}
        <select value={role} onChange={(event) => setRole(event.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
      </label>
      <br />

      <label>
        <input type="checkbox" checked={agree} onChange={(event) => setAgree(event.target.checked)} /> I agree to the
        rules
      </label>
      <br />

      <button type="submit" disabled={!agree || name.trim() === ''}>
        Submit
      </button>

      <p>Live preview: {name || '(empty)'} / {role}</p>
      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </form>
  );
}

export default ControlledForm;
