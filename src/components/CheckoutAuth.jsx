import { useState } from 'react';
import AuthForm from './AuthForm';

export default function CheckoutAuth() {
  const [mode, setMode] = useState('login');
  const isLogin = mode === 'login';
  return (
    <section className="narrow">
      <h1>{isLogin ? 'Inicia sesión para comprar' : 'Crea tu cuenta para comprar'}</h1>
      <p>Los productos de tu carrito se conservan.</p>
      <AuthForm key={mode} mode={mode} />
      <p>
        {isLogin ? '¿Todavía no tienes cuenta? ' : '¿Ya tienes cuenta? '}
        <button className="text-button" type="button" onClick={() => setMode(isLogin ? 'register' : 'login')}>
          {isLogin ? 'Regístrate' : 'Inicia sesión'}
        </button>
      </p>
    </section>
  );
}
