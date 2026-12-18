import {Link} from 'react-router-dom';
import {useWishlist} from '../context/WishlistContext';
import {useCart} from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import Icon from '../components/Icon';
export default function Wishlist() {
 const {saved, count, remove, removeMany}=useWishlist();
 const {addMany}=useCart();
 const available=saved.filter(p=>p.inStock);
 function moveAll(){addMany(available,1,false);removeMany(available);}
 return <section className="panel wishlist-page"><nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">Wishlist</span></nav><div className="wishlist-heading"><div><h1>Wishlist ({count} {count===1?'item':'items'})</h1><p>Keep your favourite groceries close at hand.</p></div>{count>0&&<button className="button" type="button" disabled={!available.length} onClick={moveAll}><Icon name="cart"/> Move all in-stock items to cart</button>}</div>
 {count===0?<div className="wishlist-empty"><span className="wishlist-empty-icon"><Icon name="heart" size={48}/></span><h2>Your wishlist is empty</h2><p>Save your favourite groceries by tapping the heart on any product.</p><Link className="button" to="/categories">Browse products</Link></div>:<><p>{available.length} of {count} saved items in stock. Moving all leaves unavailable items here.</p><div className="product-grid">{saved.map(product=><ProductCard key={product.id} product={product} wishlistView onRemove={remove}/>)}</div></>}
 </section>;
}
