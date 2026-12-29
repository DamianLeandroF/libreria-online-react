import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartWidget() {
  const { totalUnits } = useCart();
  return (
    <Link className="cart-widget" to="/cart" aria-label={`Carrito, ${totalUnits} unidades`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M16 20h.01"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="cart-count">{totalUnits}</span>
    </Link>
  );
}
