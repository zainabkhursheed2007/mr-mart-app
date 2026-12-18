import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { products } from '../data/products';
const WishlistContext = createContext(null);
const key = 'mr-mart-wishlist';
const validIds = new Set(products.map(p => p.id));
function readSaved() {
  try { const ids = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(ids) ? [...new Set(ids.map(Number).filter(id => validIds.has(id)))] : []; } catch { return []; }
}
export function WishlistProvider({children}) {
  const [ids,setIds] = useState(readSaved);
  const [notice,setNotice] = useState(null);
  const timer = useRef();
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(ids)); } catch {} }, [ids]);
  useEffect(() => () => clearTimeout(timer.current), []);
  function notify(message, undo) { clearTimeout(timer.current); setNotice({message,undo}); timer.current = setTimeout(() => setNotice(null), undo ? 7000 : 3000); }
  function restore(restoreIds) { setIds(old => [...new Set([...old,...restoreIds])]); notify('Wishlist restored'); }
  function remove(product) { setIds(old => old.filter(id => id !== product.id)); notify('Removed from wishlist: '+product.name, () => restore([product.id])); }
  function toggle(product) { if (ids.includes(product.id)) remove(product); else { setIds(old => old.includes(product.id) ? old : [...old,product.id]); notify('Added to wishlist: '+product.name); } }
  function removeMany(items) { const removed = items.map(p => p.id); setIds(old => old.filter(id => !removed.includes(id))); notify('Moved in-stock items to cart'); }
  const saved = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  return <WishlistContext.Provider value={{saved, count: ids.length, isSaved: id => ids.includes(id), toggle, remove, removeMany}}>{children}<div className="wishlist-toast-region" aria-live="polite" aria-atomic="true">{notice && <div className="wishlist-toast"><span>✓ {notice.message}</span>{notice.undo && <button type="button" onClick={notice.undo}>Undo</button>}</div>}</div></WishlistContext.Provider>;
}
export function useWishlist() { return useContext(WishlistContext); }
