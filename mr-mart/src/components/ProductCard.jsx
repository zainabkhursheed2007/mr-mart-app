import ProductImage from './ProductImage';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Icon from './Icon';
import WishlistButton from './WishlistButton';
export const formatPrice = amount => `PKR ${amount.toLocaleString('en-PK')}`;
export default function ProductCard({ product, wishlistView=false, onRemove }) {
  const { addToCart } = useCart();
  const sale = product.onSale && typeof product.salePrice === 'number';
  return <article className="product-card">
    <div className="product-media"><Link className="product-visual" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
      <ProductImage product={product}/>
      {sale && <span className="badge badge-sale product-sale">SALE</span>}
    </Link><WishlistButton product={product} compact/></div>
    <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
    <div className="product-prices">{sale && <del aria-label={`Regular price ${formatPrice(product.price)}`}>{formatPrice(product.price)}</del>}<strong>{formatPrice(sale ? product.salePrice : product.price)}</strong><span> / {product.unit}</span></div>
    <div className="product-rating"><span className="rating-stars" aria-hidden="true">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5-Math.round(product.rating))}</span><span>{product.rating.toFixed(1)} / 5</span></div>
    {wishlistView && <span className={product.inStock?"stock-available":"stock-unavailable"}>{product.inStock?"✓ In stock":"✕ Out of stock"}</span>}
    <button className="button product-add" type="button" disabled={!product.inStock} onClick={() => addToCart(product)}>{product.inStock ? <><Icon name="cart"/> Add to Cart</> : 'Out of stock'}</button>
    {wishlistView && <button className="button wishlist-remove" type="button" onClick={()=>onRemove(product)}>Remove <span className="sr-only">{product.name}</span></button>}
  </article>;
}
