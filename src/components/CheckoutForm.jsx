import { useState } from 'react';
import Field from './Field';

const FIELDS = [
  { name: 'name', label: 'Nombre y apellido', autoComplete: 'name', message: 'Escribe tu nombre y apellido.' },
  { name: 'phone', label: 'Teléfono', type: 'tel', autoComplete: 'tel', message: 'Escribe un teléfono válido, solo con números.', pattern: /^\+?[\d\s()-]{7,20}$/ },
  { name: 'address', label: 'Dirección', autoComplete: 'street-address', message: 'Escribe la dirección de entrega.' },
  { name: 'city', label: 'Ciudad', autoComplete: 'address-level2', message: 'Escribe la ciudad.' },
  { name: 'postalCode', label: 'Código postal', autoComplete: 'postal-code', message: 'Escribe el código postal.' },
];

const EMPTY_BUYER = Object.fromEntries(FIELDS.map(({ name }) => [name, '']));

export default function CheckoutForm({ onConfirm, isSubmitting }) {
  const [values, setValues] = useState(EMPTY_BUYER);
  const [errors, setErrors] = useState({});

  const handleChange = ({ target: { name, value } }) =>
    setValues(current => ({ ...current, [name]: value }));

  const handleSubmit = event => {
    event.preventDefault();
    const buyer = Object.fromEntries(FIELDS.map(({ name }) => [name, values[name].trim()]));
    const invalidFields = FIELDS.filter(({ name, pattern = /\S/ }) => !pattern.test(buyer[name]));
    setErrors(Object.fromEntries(invalidFields.map(({ name, message }) => [name, message])));
    if (invalidFields.length === 0) {
      onConfirm(buyer);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {FIELDS.map(({ name, label, type = 'text', autoComplete }) => (
        <Field key={name} name={name} label={label} type={type} autoComplete={autoComplete}
          value={values[name]} onChange={handleChange} error={errors[name]} disabled={isSubmitting} />
      ))}
      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Generando la orden…' : 'Confirmar compra'}
      </button>
    </form>
  );
}
