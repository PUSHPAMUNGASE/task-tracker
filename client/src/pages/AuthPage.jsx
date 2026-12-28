import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage({ mode }) {
  const { authenticate } = useAuth();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // This one page is used for both register and login
  const isRegister = mode === 'register';

  // Text and settings that depend on the mode
  const heading = isRegister ? 'Create your account' : 'Log in';
  const submitText = isRegister ? 'Create account' : 'Log in';
  const minPasswordLength = isRegister ? 8 : 1;
  const passwordAutoComplete = isRegister ? 'new-password' : 'current-password';
  const linkPath = isRegister ? '/login' : '/register';
  const linkText = isRegister ? 'I already have an account' : 'Create an account';

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formValues = Object.fromEntries(new FormData(event.target));

    try {
      await authenticate(mode, formValues);
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth">
      <h1>{heading}</h1>

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <label>
            Name
            <input
              name="name"
              required
              minLength={2}
              maxLength={60}
              autoComplete="name"
            />
          </label>
        )}

        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            required
            minLength={minPasswordLength}
            maxLength={72}
            autoComplete={passwordAutoComplete}
          />
        </label>

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}

        <button className="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Please wait…' : submitText}
        </button>
      </form>

      <p>
        <Link to={linkPath}>{linkText}</Link>
      </p>
    </main>
  );
}