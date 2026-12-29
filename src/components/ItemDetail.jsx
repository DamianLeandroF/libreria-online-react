import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getCategoryName } from '../utils/categories';
import { formatPrice } from '../utils/formatPrice';
import ItemCount from './ItemCount';

export default function ItemDetail({ product }) {
  const { name, description, price, image, stock, category } = product;
  const { addItem, getQuantity } = useCart();
  const [addedUnits, setAddedUnits] = useState(0);
  const inCart = getQuantity(product.id);
  const available = Math.max(0, stock - inCart);

  const handleAdd = quantity => {
    addItem(product, quantity);
    setAddedUnits(quantity);
  };

  return (
    <article className="detail">
      <img src={image} alt={name} width="640" height="480" />
      <div>
        <Link to={`/category/${category}`}>{getCategoryName(category) ?? 'Categoría'}</Link>
        <h1>{name}</h1>
        <p>{description}</p>
        <p className="detail-price">{formatPrice(price)}</p>
        <p className={stock > 0 ? 'muted' : 'sold-out'}>
          {stock > 0 ? `${stock} unidades en stock` : 'Sin stock por el momento'}
          {inCart > 0 && ` · ${inCart} en tu carrito`}
        </p>

        {available > 0 && <ItemCount key={available} max={available} onAdd={handleAdd} />}
        {stock > 0 && available === 0 && (
          <p className="notice">Ya tienes en el carrito todas las unidades disponibles.</p>
        )}

        {addedUnits > 0 && (
          <p className="notice notice-success" role="status">
            {addedUnits === 1 ? 'Se agregó 1 unidad.' : `Se agregaron ${addedUnits} unidades.`}{' '}
            <Link to="/cart">Ver el carrito</Link>
          </p>
        )}
        <Link className="back-link" to="/">Seguir comprando</Link>
      </div>
    </article>
  );
}
