import {products} from './products.js';
import {categories} from './categories.js';
export const effectivePrice = p => p.onSale && typeof p.salePrice === 'number' ? p.salePrice : p.price;
export const categoryName = value => categories.find(c => c.id.toLowerCase() === value.toLowerCase() || c.name.toLowerCase() === value.toLowerCase())?.name || value;
export function searchProducts(params) {
  const q = (params.get('q') || '').trim().toLowerCase();
  const selected = params.getAll('category').map(categoryName);
  const min = params.get('min'), max = params.get('max');
  const rating = Number(params.get('rating') || 0);
  const result = products.filter(p => (!q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)) && (!selected.length || selected.includes(p.category)) && (!min || effectivePrice(p)>=Number(min)) && (!max || effectivePrice(p)<=Number(max)) && (params.get('stock')!=='1' || p.inStock) && p.rating>=rating);
  const sort = params.get('sort');
  const comparators = {low:(a,b)=>effectivePrice(a)-effectivePrice(b),high:(a,b)=>effectivePrice(b)-effectivePrice(a),rating:(a,b)=>b.rating-a.rating,name:(a,b)=>a.name.localeCompare(b.name)};
  return result.sort(comparators[sort] || ((a,b)=>Number(b.name.toLowerCase().includes(q))-Number(a.name.toLowerCase().includes(q))));
}
