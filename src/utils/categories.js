export const CATEGORIES = [
  { id: 'papeleria', name: 'Papelería' },
  { id: 'archivo', name: 'Archivo' },
  { id: 'oficina', name: 'Oficina' },
  { id: 'tecnologia', name: 'Tecnología' },
];

export const getCategoryName = categoryId => CATEGORIES.find(({ id }) => id === categoryId)?.name;
