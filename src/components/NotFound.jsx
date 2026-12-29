import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import Message from './Message';

export default function NotFound() {
  usePageTitle('Página no encontrada');
  return (
    <Message title="Página no encontrada" action={<Link className="button" to="/">Ver el catálogo</Link>}>
      La dirección que abriste no existe en la tienda.
    </Message>
  );
}
