import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../utils/categories';
import CartWidget from './CartWidget';

function SessionMenu() {
  const { user, isLoading, logout } = useAuth();
  const [hasError, setHasError] = useState(false);

  if (isLoading) {
    return <span className="session-email">Validando sesión…</span>;
  }
  if (!user) {
    return <Link className="nav-action" to="/login">Iniciar sesión</Link>;
  }

  const handleLogout = async () => {
    setHasError(false);
    try {
      await logout();
    } catch {
      setHasError(true);
    }
  };

  return (
    <>
      <span className="session-email" title={user.email}>{user.email}</span>
      <button className="nav-action" type="button" onClick={handleLogout}>Cerrar sesión</button>
      {hasError && <span role="alert">No se pudo cerrar la sesión.</span>}
    </>
  );
}

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <Link className="brand" to="/">
          <img src="/logo.svg" alt="" width="36" height="36" />
          Librería Online
        </Link>
        <div className="session">
          <SessionMenu />
        </div>
        <CartWidget />
      </div>
      <nav className="category-nav" aria-label="Categorías">
        <div className="container">
          <NavLink to="/" end>Todo</NavLink>
          {CATEGORIES.map(({ id, name }) => (
            <NavLink key={id} to={`/category/${id}`}>{name}</NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
