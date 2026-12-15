import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, login, selectAuthError, selectAuthStatus, selectUser } from '../features/auth/authSlice';
import { useForm } from '../hooks/useForm';
import Field from '../components/Field';

function validateLogin(v) {
  const e = {};
  if (!v.email.trim()) e.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address';
  if (!v.password) e.password = 'Password is required';
  else if (v.password.length < 6) e.password = 'Password must be at least 6 characters';
  return e;
}

export default function LoginPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const user = useSelector(selectUser);
  const status = useSelector(selectAuthStatus);
  const error = useSelector(selectAuthError);
  const from = location.state?.from ?? '/books';

  const form = useForm({ email: '', password: '' }, validateLogin);

  useEffect(() => () => { dispatch(clearError()); }, [dispatch]);

  if (user) return <Navigate to={from} replace />;

  function onValid(values) {
    dispatch(login({ ...values, email: values.email.trim() }));
  }

  const { values, getError, handleChange, handleBlur } = form;
  return (
    <section className="narrow">
      <h1>Login</h1>
      {location.state?.from ? <p className="notice">Please log in to open <code>{location.state.from.pathname}</code>.</p> : null}
      <p className="muted">Demo account: admin@lab.com / Admin@123</p>
      <form className="form" onSubmit={form.handleSubmit(onValid)} noValidate>
        <Field label="Email" error={getError('email')}>
          {(p) => <input {...p} name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} />}
        </Field>
        <Field label="Password" error={getError('password')}>
          {(p) => <input {...p} name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} />}
        </Field>
        {error ? <p className="error" role="alert">{error}</p> : null}
        <button type="submit" className="btn primary" disabled={status === 'loading'}>
          {status === 'loading' ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </section>
  );
}
