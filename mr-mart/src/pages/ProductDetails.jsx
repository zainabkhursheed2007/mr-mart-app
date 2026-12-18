import {siteInfo} from '../data/siteInfo';
import {money} from '../data/commerce';
import {useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import ProductCard,{formatPrice} from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import WishlistButton from '../components/WishlistButton';
import Icon from '../components/Icon';
import {useCart} from '../context/CartContext';
import {products} from '../data/products';
function Details({product}) {
  const [quantity,setQuantity] = useState(1);
  const {addToCart} = useCart();
  const sale = product.onSale && typeof product.salePrice==='number';
  const price = sale ? product.salePrice : product.price;
  const categoryUrl = '/search?'+new URLSearchParams({category:product.category});
  const related = products.filter(p=>p.category===product.category && p.id!==product.id).slice(0,4);
  return <div className="details-page">
    <section className="panel detail-panel">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><Link to={categoryUrl}>{product.category}</Link><span aria-hidden="true">›</span><span aria-current="page">{product.name}</span></nav>
      <div className="detail-layout"><div className="detail-image"><ProductImage product={product}/></div><div className="detail-info">
        <Link className="detail-category" to={categoryUrl}>{product.category}</Link><h1>{product.name}</h1>
        <div className="product-rating"><span className="rating-stars" aria-hidden="true">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5-Math.round(product.rating))}</span><span>{product.rating.toFixed(1)} / 5</span></div>
        <div className="detail-price">{sale&&<><span className="badge badge-sale">% SALE</span><del aria-label={`Regular price ${formatPrice(product.price)}`}>{formatPrice(product.price)}</del></>}<strong>{formatPrice(price)}</strong><span> / {product.unit}</span></div>
        <p className={product.inStock?'stock-available':'stock-unavailable'}>{product.inStock?'✓ In stock':'✕ Out of stock'}</p><p>{product.description}</p>
        <div className="detail-quantity"><span id="quantity-label">Quantity ({product.unit})</span><div className="quantity-controls" role="group" aria-labelledby="quantity-label"><button type="button" disabled={quantity===1} aria-label="Decrease quantity" onClick={()=>setQuantity(q=>Math.max(1,q-1))}>−</button><output aria-live="polite">{quantity}</output><button type="button" disabled={quantity===10} aria-label="Increase quantity" onClick={()=>setQuantity(q=>Math.min(10,q+1))}>+</button></div></div>
        <div className="detail-total" role="status">Total: <strong>{formatPrice(price*quantity)}</strong></div>
        <div className="detail-actions"><button className="button product-add" type="button" disabled={!product.inStock} onClick={()=>addToCart(product,quantity)}>{product.inStock?<><Icon name="cart"/> Add to Cart</>:'Out of stock'}</button><WishlistButton product={product}/></div>
        <aside className="detail-delivery"><h2><Icon name="truck"/> Delivery info</h2><ul><li>⏱ Estimated delivery {siteInfo.deliveryTime}</li><li>✓ Free delivery on orders above {money(siteInfo.freeDeliveryAbove)}</li><li>✓ Cash on delivery available</li></ul><p className="prototype-note">Sample delivery terms for this prototype.</p></aside>
      </div></div>
    </section>
    <section className="section-block"><div className="section-heading"><h2>Related Products</h2><Link to={categoryUrl}>View all {product.category}</Link></div><div className="product-grid">{related.map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
  </div>;
}
export default function ProductDetails(){const {id}=useParams();const product=products.find(p=>String(p.id)===id);return product?<Details key={product.id} product={product}/>:<section className="panel no-results"><span aria-hidden="true">🛒</span><h1>Product not found</h1><p>Sorry, this grocery item could not be found. You can still explore our other products.</p><Link className="button" to="/categories">Back to the shop</Link></section>;}
