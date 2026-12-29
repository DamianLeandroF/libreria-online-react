import { readFile } from 'node:fs/promises';
import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const keyPath = process.argv[2];
if (!keyPath) {
  console.error('Falta la ruta de la clave: npm run seed -- ruta/a/la-clave.json');
  process.exit(1);
}

const serviceAccount = JSON.parse(await readFile(keyPath, 'utf8'));
const products = JSON.parse(await readFile(new URL('./products.json', import.meta.url), 'utf8'));

const db = getFirestore(initializeApp({ credential: cert(serviceAccount) }));
const batch = db.batch();
Object.entries(products).forEach(([id, product]) => batch.set(db.collection('products').doc(id), product));
await batch.commit();
console.log(`${Object.keys(products).length} productos guardados en Firestore.`);
