import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';
import AuthForm from './AuthForm';
import Loader from './Loader';

export default function Login({ mode }) {
  const { user, isLoading } = useAuth();
  const isRegister = mode === 'register';
  const title = isRegister ? 'Crear cuenta' : 'Iniciar sesión';
  usePageTitle(title);

  if (isLoading) {
    return <Loader>Validando sesión…</Loader>;
  }
  if (user) {
    return <Navigate to="/" replace />;
  }
  return (
    <section className="narrow">
      <h1>{title}</h1>
      <AuthForm mode={mode} />
      <p>
        {isRegister ? '¿Ya tienes cuenta? ' : '¿Todavía no tienes cuenta? '}
        <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Inicia sesión' : 'Regístrate'}</Link>
      </p>
    </section>
  );
}
