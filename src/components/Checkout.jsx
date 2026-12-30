import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { createOrder, OrderError } from '../services/orders';
import { formatPrice } from '../utils/formatPrice';
import CheckoutAuth from './CheckoutAuth';
import CheckoutForm from './CheckoutForm';
import EmptyCart from './EmptyCart';
import Loader from './Loader';
import Message from './Message';

export default function Checkout() {
  const { user, isLoading } = useAuth();
  const { items, total, clearCart, syncProduct } = useCart();
  const [orderId, setOrderId] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isCreatingOrder = useRef(false);
  usePageTitle(orderId ? 'Compra confirmada' : 'Finalizar compra');

  const handleConfirm = async buyer => {
    if (isCreatingOrder.current) {
      return;
    }
    isCreatingOrder.current = true;
    setError('');
    setIsSubmitting(true);
    try {
      const newOrderId = await createOrder({ user, buyer, items });
      setOrderId(newOrderId);
      clearCart();
    } catch (failure) {
      if (failure instanceof OrderError) {
        setError(failure.message);
        if (failure.product) {
          syncProduct(failure.product);
        }
      } else {
        setError('No se pudo generar la orden. Tu carrito sigue intacto: vuelve a intentarlo.');
      }
    } finally {
      isCreatingOrder.current = false;
      setIsSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <Message
        title="¡Gracias por tu compra!"
        image="/images/pedido-listo.svg"
        action={<Link className="button" to="/">Volver al catálogo</Link>}
      >
        Tu orden quedó registrada con el ID <strong className="order-id">{orderId}</strong>
      </Message>
    );
  }
  if (isLoading) {
    return <Loader>Validando sesión…</Loader>;
  }
  if (!user) {
    return <CheckoutAuth />;
  }
  if (items.length === 0) {
    return <EmptyCart />;
  }
  return (
    <section>
      <h1>Finalizar compra</h1>
      <div className="checkout">
        <div>
          <h2>Datos de entrega</h2>
          <p className="muted">Compras como {user.email}</p>
          {error && (
            <p className="notice notice-error" role="alert">
              {error} <Link to="/cart">Ver el carrito</Link>
            </p>
          )}
          <CheckoutForm onConfirm={handleConfirm} isSubmitting={isSubmitting} />
        </div>
        <aside className="order-summary">
          <h2>Tu pedido</h2>
          <ul>
            {items.map(({ id, name, image, quantity, price }) => (
              <li key={id}>
                <img src={image} alt="" width="64" height="48" />
                <span>{quantity} × {name}</span>
                <span className="order-price">{formatPrice(price * quantity)}</span>
              </li>
            ))}
          </ul>
          <p>
            <strong>Total</strong>
            <strong>{formatPrice(total)}</strong>
          </p>
        </aside>
      </div>
    </section>
  );
}
