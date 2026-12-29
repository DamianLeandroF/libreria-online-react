import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage } from '../utils/authErrors';
import Field from './Field';

function validate({ email, password, confirmation }, isRegister) {
  const errors = {};
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = 'Escribe un email válido, por ejemplo ana@correo.com.';
  }
  if (!password) {
    errors.password = 'Escribe tu contraseña.';
  } else if (isRegister && password.length < 6) {
    errors.password = 'Usa al menos 6 caracteres.';
  }
  if (isRegister && password !== confirmation) {
    errors.confirmation = 'Las contraseñas no coinciden.';
  }
  return errors;
}

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const [values, setValues] = useState({ email: '', password: '', confirmation: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = ({ target: { name, value } }) =>
    setValues(current => ({ ...current, [name]: value }));

  const handleSubmit = async event => {
    event.preventDefault();
    const credentials = { ...values, email: values.email.trim() };
    const foundErrors = validate(credentials, isRegister);
    setErrors(foundErrors);
    setSubmitError('');
    if (Object.keys(foundErrors).length > 0) {
      return;
    }
    setIsSubmitting(true);
    try {
      await (isRegister ? register : login)(credentials.email, credentials.password);
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
      setIsSubmitting(false);
    }
  };

  const submitLabel = isRegister ? 'Crear cuenta' : 'Iniciar sesión';
  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="Email" name="email" type="email" autoComplete="email"
        value={values.email} onChange={handleChange} error={errors.email} />
      <Field label="Contraseña" name="password" type="password"
        autoComplete={isRegister ? 'new-password' : 'current-password'}
        value={values.password} onChange={handleChange} error={errors.password} />
      {isRegister && (
        <Field label="Repite la contraseña" name="confirmation" type="password" autoComplete="new-password"
          value={values.confirmation} onChange={handleChange} error={errors.confirmation} />
      )}
      {submitError && <p className="notice notice-error" role="alert">{submitError}</p>}
      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Un momento…' : submitLabel}
      </button>
    </form>
  );
}
