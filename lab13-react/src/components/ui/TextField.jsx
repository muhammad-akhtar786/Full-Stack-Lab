import { useId } from 'react';

// useId gives every instance a unique id, so the label always points to the right input
// (React 19 passes "ref" as a normal prop. In React 18 you would need forwardRef.)
function TextField({ label, value, onChange, placeholder, ref }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        ref={ref}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default TextField;
