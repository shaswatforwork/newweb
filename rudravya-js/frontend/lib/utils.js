export function formatRupeesFromPaise(paise) {
  const rupees = (paise / 100).toFixed(2);
  return `₹${rupees}`;
}
