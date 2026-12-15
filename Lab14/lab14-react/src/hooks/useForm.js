import { useMemo, useState } from 'react';

/**
 * Small reusable form hook.
 * validate must be a stable function (defined outside the component).
 */
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});

  // Errors are DERIVED from values: never store them in state
  const errors = useMemo(() => validate(values), [values, validate]);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  // Only show an error once the user has touched the field (or tried to submit)
  const getError = (name) => (touched[name] ? errors[name] : undefined);

  function handleSubmit(onValid) {
    return (event) => {
      event.preventDefault();
      const allTouched = Object.fromEntries(Object.keys(values).map((k) => [k, true]));
      setTouched(allTouched);
      const firstInvalid = Object.keys(errors)[0];
      if (!firstInvalid) {
        onValid(values);
        return;
      }
      const field = event.currentTarget.querySelector(`[name="${firstInvalid}"]`);
      requestAnimationFrame(() => field?.focus());
    };
  }

  function reset(next = initialValues) {
    setValues(next);
    setTouched({});
  }

  return { values, errors, touched, isValid, getError, handleChange, handleBlur, handleSubmit, reset };
}
