import { Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import FormField from '../components/FormField.jsx';
import { validateLogin } from '../data/validation.js';
import { clearError, login, selectAuth } from '../features/auth/authSlice.js';
import { useForm } from '../hooks/useForm.js';

const initialValues = { email: '', password: '' };

export default function LoginPage() {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { user, status, error } = useSelector(selectAuth);
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(initialValues, validateLogin);
  const destination = state?.from;
  const loading = status === 'loading';

  if (user) return <Navigate to={destination ?? '/contacts'} replace />;

  function inputProps(name) {
    return {
      name, value: values[name], onBlur: handleBlur, required: true,
      onChange(event) {
        if (error) dispatch(clearError());
        handleChange(event);
      },
    };
  }

  return (
    <section className="login-width">
      <h1>Login</h1>
      {destination && <p className="notice">Sign in to continue to <code>{destination.pathname}</code>.</p>}
      <form className="panel form" noValidate onSubmit={handleSubmit(({ email, password }) => {
        dispatch(login({ email: email.trim(), password }));
      })}>
        <p className="demo">Demo account <strong>student@lab.com</strong> / <strong>Lab14@pass</strong></p>
        <FormField label="Email" error={touched.email && errors.email}>
          {(props) => <input {...props} {...inputProps('email')} type="email" autoComplete="username" />}
        </FormField>
        <FormField label="Password" error={touched.password && errors.password}>
          {(props) => <input {...props} {...inputProps('password')} type="password" autoComplete="current-password" />}
        </FormField>
        {error && <p className="error" role="alert">{error}</p>}
        <div><button className="button primary" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button></div>
      </form>
    </section>
  );
}
