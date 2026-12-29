import { createContext, useContext, useEffect, useState } from 'react';
import { getTotal, getTotalUnits } from '../utils/cart';

const STORAGE_KEY = 'libreria-online-cart';
const CartContext = createContext(null);

function readStoredCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function storeCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    storeCart(items);
  }, [items]);

  const addItem = ({ id, name, price, image, stock }, quantity) =>
    setItems(current => {
      const previous = current.find(item => item.id === id)?.quantity ?? 0;
      const updated = { id, name, price, image, stock, quantity: Math.min(previous + quantity, stock) };
      return previous > 0
        ? current.map(item => (item.id === id ? updated : item))
        : [...current, updated];
    });

  const setQuantity = (id, quantity) =>
    setItems(current =>
      current.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item,
      ),
    );

  const removeItem = id => setItems(current => current.filter(item => item.id !== id));

  const clearCart = () => setItems([]);

  const syncProduct = ({ id, price, stock }) =>
    setItems(current => current.map(item => (item.id === id ? { ...item, price, stock } : item)));

  const getQuantity = id => items.find(item => item.id === id)?.quantity ?? 0;

  const value = {
    items,
    totalUnits: getTotalUnits(items),
    total: getTotal(items),
    addItem,
    setQuantity,
    removeItem,
    clearCart,
    syncProduct,
    getQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
