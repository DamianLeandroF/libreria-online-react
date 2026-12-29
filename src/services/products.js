import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore/lite';
import { db } from '../firebase/config';

const toProduct = snapshot => ({ id: snapshot.id, ...snapshot.data() });

export async function getProducts(categoryId) {
  const products = collection(db, 'products');
  const source = categoryId ? query(products, where('category', '==', categoryId)) : products;
  const { docs } = await getDocs(source);
  return docs.map(toProduct).sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

export async function getProductById(productId) {
  const snapshot = await getDoc(doc(db, 'products', productId));
  return snapshot.exists() ? toProduct(snapshot) : null;
}
