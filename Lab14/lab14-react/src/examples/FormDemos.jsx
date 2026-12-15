import { useRef, useState } from 'react';

function Controlled() {
  const [values, setValues] = useState({ name: '', level: 'beginner', newsletter: false });
  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }
  return (
    <div className="card">
      <h3>Controlled form</h3>
      <p className="muted">React state is the single source of truth.</p>
      <div className="form">
        <label>Name <input name="name" value={values.name} onChange={handleChange} /></label>
        <label>Level
          <select name="level" value={values.level} onChange={handleChange}>
            <option value="beginner">Beginner</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>
        <label className="inline">
          <input type="checkbox" name="newsletter" checked={values.newsletter} onChange={handleChange} />
          Subscribe
        </label>
        <pre data-testid="controlled-values">{JSON.stringify(values, null, 2)}</pre>
      </div>
    </div>
  );
}

function Uncontrolled() {
  const nameRef = useRef(null);
  const [result, setResult] = useState(null);
  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)); // read once on submit
    setResult({ ...data, viaRef: nameRef.current.value });
  }
  return (
    <div className="card">
      <h3>Uncontrolled form</h3>
      <p className="muted">The DOM keeps the value; we read it on submit.</p>
      <form className="form" onSubmit={handleSubmit}>
        <label>Name <input name="name" defaultValue="" ref={nameRef} /></label>
        <label>Email <input name="email" type="email" defaultValue="" /></label>
        <button className="btn primary" type="submit">Submit</button>
      </form>
      {result ? <pre data-testid="uncontrolled-values">{JSON.stringify(result, null, 2)}</pre> : null}
    </div>
  );
}

export default function FormDemos() {
  return (
    <section>
      <h2>Controlled vs uncontrolled</h2>
      <div className="grid"><Controlled /><Uncontrolled /></div>
    </section>
  );
}
