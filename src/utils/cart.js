export const getTotalUnits = items => items.reduce((units, { quantity }) => units + quantity, 0);

export const getTotal = items =>
  items.reduce((cents, { price, quantity }) => cents + Math.round(price * 100) * quantity, 0) / 100;
