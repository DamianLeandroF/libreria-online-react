import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getProducts } from '../services/products';
import { getCategoryName } from '../utils/categories';
import ItemList from './ItemList';
import Loader from './Loader';
import Message from './Message';

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const loadProducts = useCallback(() => getProducts(categoryId), [categoryId]);
  const { status, data: products, retry } = useAsync(loadProducts);
  const title = categoryId ? getCategoryName(categoryId) ?? 'Categoría' : 'Todo para tu escritorio';
  usePageTitle(categoryId ? title : '');

  if (status === 'loading') {
    return <Loader>Cargando productos…</Loader>;
  }
  if (status === 'error') {
    return (
      <Message
        title="No se pudo cargar el catálogo"
        action={<button className="button" type="button" onClick={retry}>Reintentar</button>}
      >
        Revisa tu conexión y vuelve a intentarlo.
      </Message>
    );
  }
  if (products.length === 0) {
    return (
      <Message
        title={categoryId ? 'No hay productos en esta categoría' : 'El catálogo está vacío'}
        action={categoryId && <Link className="button" to="/">Ver todo el catálogo</Link>}
      >
        {categoryId ? 'Prueba con otra categoría del menú.' : 'Todavía no hay productos a la venta.'}
      </Message>
    );
  }
  return (
    <section>
      <h1>{title}</h1>
      <ItemList products={products} />
    </section>
  );
}
