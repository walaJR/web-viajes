let current = 1117; // para que el primero sea 1118 como ejemplo
export const nextId = () => {
  current += 1;
  return current;
};