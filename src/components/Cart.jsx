import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatPrice } from '../utils/formatPrice';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';

export default function Cart() {
  const { items, total, totalUnits, clearCart } = useCart();
  usePageTitle('Carrito');

  if (items.length === 0) {
    return <EmptyCart />;
  }
  return (
    <section>
      <h1>Tu carrito</h1>
      <ul className="cart-list">
        {items.map(item => <CartItem key={item.id} item={item} />)}
      </ul>
      <div className="cart-summary">
        <button className="text-button" type="button" onClick={clearCart}>Vaciar carrito</button>
        <p>
          {totalUnits === 1 ? '1 unidad' : `${totalUnits} unidades`}
          <strong>Total: {formatPrice(total)}</strong>
        </p>
        <Link className="button" to="/checkout">Finalizar compra</Link>
      </div>
    </section>
  );
}
