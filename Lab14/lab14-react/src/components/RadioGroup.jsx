import { useId } from 'react';

export default function RadioGroup({ legend, name, options, value, onChange, onBlur, error }) {
  const errorId = useId();
  return (
    <fieldset className={`field${error ? ' has-error' : ''}`}>
      <legend>{legend}</legend>
      <div className="radio-row">
        {options.map((opt) => (
          <label key={opt} className="inline">
            <input type="radio" name={name} value={opt} checked={value === opt}
              onChange={onChange} onBlur={onBlur} aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined} />
            {opt}
          </label>
        ))}
      </div>
      {error ? <p id={errorId} className="error" role="alert">{error}</p> : null}
    </fieldset>
  );
}
