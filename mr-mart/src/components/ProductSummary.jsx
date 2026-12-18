import ProductImage from './ProductImage';
import {products} from '../data/products';
import {Link} from 'react-router-dom';
export default function ProductSummary({items}) {return <ul className="product-summary-list">{items.map(item=>{const p=item.product||products.find(p=>p.id===item.productId);if(!p)return null;return <li key={p.id}><ProductImage product={p}/><div><Link to={`/product/${p.id}`}>{p.name}</Link><div>{item.quantity} × {item.unit||p.unit} · PKR {item.price??(p.onSale?p.salePrice:p.price)}</div></div></li>;})}</ul>}
