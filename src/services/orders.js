import { collection, doc, runTransaction, serverTimestamp } from 'firebase/firestore/lite';
import { db } from '../firebase/config';
import { getTotal } from '../utils/cart';

export class OrderError extends Error {
  constructor(message, product) {
    super(message);
    this.product = product;
  }
}

function assertAvailable(item, snapshot) {
  if (!snapshot.exists()) {
    throw new OrderError(`"${item.name}" ya no está a la venta. Quítalo del carrito para continuar.`);
  }
  const { price, stock } = snapshot.data();
  const latest = { id: item.id, price, stock };
  if (stock < item.quantity) {
    throw new OrderError(
      `Solo quedan ${stock} unidades de "${item.name}". Ajusta la cantidad en el carrito.`,
      latest,
    );
  }
  if (price !== item.price) {
    throw new OrderError(
      `El precio de "${item.name}" cambió. Revisa el nuevo total antes de confirmar.`,
      latest,
    );
  }
}

export async function createOrder({ user, buyer, items }) {
  if (items.length === 0) {
    throw new OrderError('El carrito está vacío.');
  }
  const orderRef = doc(collection(db, 'orders'));

  await runTransaction(db, async transaction => {
    const productRefs = items.map(({ id }) => doc(db, 'products', id));
    const snapshots = await Promise.all(productRefs.map(ref => transaction.get(ref)));
    items.forEach((item, index) => assertAvailable(item, snapshots[index]));

    items.forEach((item, index) => {
      transaction.update(productRefs[index], { stock: snapshots[index].data().stock - item.quantity });
    });
    transaction.set(orderRef, {
      user: { uid: user.uid, email: user.email },
      buyer,
      items: items.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: getTotal(items),
      createdAt: serverTimestamp(),
    });
  });

  return orderRef.id;
}
