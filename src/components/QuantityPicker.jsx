export default function QuantityPicker({ quantity, max, onChange, label }) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button type="button" aria-label="Quitar una unidad" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>
        −
      </button>
      <output>{quantity}</output>
      <button type="button" aria-label="Sumar una unidad" disabled={quantity >= max} onClick={() => onChange(quantity + 1)}>
        +
      </button>
    </div>
  );
}
