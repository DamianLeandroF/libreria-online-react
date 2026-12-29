import { Link } from 'react-router-dom';
import Message from './Message';

export default function EmptyCart() {
  return (
    <Message title="Tu carrito está vacío" action={<Link className="button" to="/">Ver el catálogo</Link>}>
      Agrega algún producto para poder comprar.
    </Message>
  );
}
