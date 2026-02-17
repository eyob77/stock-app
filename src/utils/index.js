export function formatDate(date) {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
}

export function adjustStock(current, change) {
  return current + change;
}
