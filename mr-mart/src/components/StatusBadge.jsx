// Visible labels and symbols distinguish statuses without relying on color.
const variants = {
  deal: { symbol: '★', label: 'Deal', className: 'badge-deal' },
  offer: { symbol: '↘', label: 'Offer', className: 'badge-offer' },
  sale: { symbol: '%', label: 'Sale', className: 'badge-sale' },
  stock: { symbol: '✓', label: 'In stock', className: 'badge-stock' },
  success: { symbol: '✓', label: 'Success', className: 'status-success' },
  error: { symbol: '!', label: 'Error', className: 'status-error' },
};
export default function StatusBadge({ type = 'deal', children }) {
  const variant = variants[type] || variants.deal;
  return <span className={`badge ${variant.className}`}><span aria-hidden="true">{variant.symbol}</span>{variant.label}{children ? `: ${children}` : ''}</span>;
}
