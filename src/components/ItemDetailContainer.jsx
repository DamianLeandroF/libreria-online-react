import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getProductById } from '../services/products';
import ItemDetail from './ItemDetail';
import Loader from './Loader';
import Message from './Message';

export default function ItemDetailContainer() {
  const { itemId } = useParams();
  const loadProduct = useCallback(() => getProductById(itemId), [itemId]);
  const { status, data: product, retry } = useAsync(loadProduct);
  usePageTitle(product?.name ?? 'Producto');

  if (status === 'loading') {
    return <Loader>Cargando producto…</Loader>;
  }
  if (status === 'error') {
    return (
      <Message
        title="No se pudo cargar el producto"
        action={<button className="button" type="button" onClick={retry}>Reintentar</button>}
      >
        Revisa tu conexión y vuelve a intentarlo.
      </Message>
    );
  }
  if (!product) {
    return (
      <Message title="Este producto no existe" action={<Link className="button" to="/">Ver el catálogo</Link>}>
        Puede que ya no esté a la venta o que el enlace sea incorrecto.
      </Message>
    );
  }
  return <ItemDetail key={product.id} product={product} />;
}
