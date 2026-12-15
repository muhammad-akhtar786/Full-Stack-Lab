import { useState } from 'react';

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const errors = validate(values);

  function handleChange({ target: { name, type, value, checked } }) {
    setValues((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur({ target: { name } }) {
    setTouched((previous) => ({ ...previous, [name]: true }));
  }

  function handleSubmit(onValid) {
    return (event) => {
      event.preventDefault();
      const invalidFields = Object.keys(errors);
      if (invalidFields.length === 0) {
        onValid(values);
        return;
      }

      setTouched(Object.fromEntries(Object.keys(values).map((name) => [name, true])));
      const field = event.currentTarget.querySelector(`[name="${invalidFields[0]}"]`);
      requestAnimationFrame(() => field?.focus());
    };
  }

  function reset() {
    setValues(initialValues);
    setTouched({});
  }

  return { values, errors, touched, handleChange, handleBlur, handleSubmit, reset };
}
