import { useState } from 'react';
import QuantityPicker from './QuantityPicker';

export default function ItemCount({ max, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="item-count">
      <QuantityPicker quantity={quantity} max={max} onChange={setQuantity} label="Cantidad" />
      <button className="button" type="button" onClick={() => onAdd(quantity)}>Agregar al carrito</button>
    </div>
  );
}
