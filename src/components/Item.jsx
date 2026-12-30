import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';

export default function Item({ product: { id, name, price, stock, image } }) {
  return (
    <Link className={stock > 0 ? 'item' : 'item item-sold-out'} to={`/item/${id}`}>
      <img src={image} alt="" width="320" height="240" />
      <h2>{name}</h2>
      <p className="item-meta">
        <strong>{formatPrice(price)}</strong>
        <span className={stock > 0 ? '' : 'sold-out'}>{stock > 0 ? `Stock: ${stock}` : 'Sin stock'}</span>
      </p>
    </Link>
  );
}
