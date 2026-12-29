import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import QuantityPicker from './QuantityPicker';

export default function CartItem({ item: { id, name, price, image, stock, quantity } }) {
  const { setQuantity, removeItem } = useCart();
  return (
    <li className="cart-item">
      <img src={image} alt="" width="96" height="72" />
      <div className="cart-item-info">
        <Link to={`/item/${id}`}>{name}</Link>
        <span className="muted">{formatPrice(price)} por unidad</span>
        {quantity > stock && (
          <span className="sold-out">{stock > 0 ? `Solo quedan ${stock}` : 'Sin stock: quítalo para continuar'}</span>
        )}
      </div>
      <QuantityPicker
        quantity={quantity}
        max={stock}
        onChange={newQuantity => setQuantity(id, newQuantity)}
        label={`Cantidad de ${name}`}
      />
      <strong className="cart-item-total">{formatPrice(price * quantity)}</strong>
      <button className="text-button" type="button" aria-label={`Eliminar ${name}`} onClick={() => removeItem(id)}>
        Eliminar
      </button>
    </li>
  );
}
