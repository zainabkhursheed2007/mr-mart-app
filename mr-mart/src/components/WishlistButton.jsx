import Icon from './Icon';
import { useWishlist } from '../context/WishlistContext';
export default function WishlistButton({product, compact=false}) {
  const {isSaved,toggle} = useWishlist(); const saved = isSaved(product.id);
  const label = saved ? 'Remove from wishlist' : 'Add to wishlist';
  return <button type="button" className={`wishlist-toggle ${compact?'wishlist-compact':''} ${saved?'is-saved':''}`} aria-label={`${label}: ${product.name}`} aria-pressed={saved} title={label} onClick={()=>toggle(product)}><Icon name="heart"/>{!compact && <span>{saved?'Saved to wishlist':'Add to wishlist'}</span>}</button>;
}
