import {createContext,useContext,useState,useEffect,useRef} from 'react';
import {Link} from 'react-router-dom';
import {products} from '../data/products';
import {read,write,totals} from '../data/commerce';
const CartContext=createContext(null), key='mrmart-cart-v2';
function initial(){const data=read(key,[]);return Array.isArray(data)?data.flatMap(i=>{const product=products.find(p=>p.id===i.id&&p.inStock);return product?[{product,quantity:Math.max(1,Math.min(10,Math.floor(Number(i.quantity)||1)))}]:[]}):[];}
export function CartProvider({children}){const [items,setItems]=useState(initial),[promo,setPromo]=useState(()=>read('mrmart-promo',false)===true),[notice,setNotice]=useState(null);const timer=useRef();
useEffect(()=>write(key,items.map(i=>({id:i.product.id,quantity:i.quantity}))),[items]);useEffect(()=>write('mrmart-promo',promo),[promo]);useEffect(()=>()=>clearTimeout(timer.current),[]);
function notify(message,undo,link=true){clearTimeout(timer.current);setNotice({message,undo,link});timer.current=setTimeout(()=>setNotice(null),undo?8000:4500);}
function merge(list,product,quantity){if(!product?.inStock)return list;const n=Math.max(1,Math.min(10,Math.floor(Number(quantity)||1)));return list.some(i=>i.product.id===product.id)?list.map(i=>i.product.id===product.id?{...i,quantity:Math.min(10,i.quantity+n)}:i):[...list,{product,quantity:n}];}
function addMany(ps,quantity=1,showNotice=true){const available=ps.filter(p=>p.inStock);if(!available.length)return;setItems(old=>available.reduce((list,p)=>merge(list,p,quantity),old));if(showNotice)notify('Added to cart (maximum 10 per product)');}
function addToCart(p,q=1){addMany([p],q);}
function updateQuantity(id,q){setItems(old=>old.map(i=>i.product.id===id?{...i,quantity:Math.max(1,Math.min(10,q))}:i));}
function remove(id){const item=items.find(i=>i.product.id===id);if(!item)return;setItems(old=>old.filter(i=>i.product.id!==id));notify('Removed from cart: '+item.product.name,()=>{setItems(old=>merge(old,item.product,item.quantity));notify('Item restored');},false);}
function clear(){setItems([]);setPromo(false);setNotice(null);clearTimeout(timer.current);}
function reorder(lines){const available=lines.map(i=>({product:products.find(p=>p.id===i.productId),quantity:i.quantity})).filter(i=>i.product?.inStock);setItems(old=>available.reduce((list,i)=>merge(list,i.product,i.quantity),old));notify(available.length?'In-stock items added to cart':'No items are currently in stock');}
return <CartContext.Provider value={{items,cartCount:items.reduce((s,i)=>s+i.quantity,0),addToCart,addMany,updateQuantity,remove,clear,reorder,promo,setPromo,...totals(items,promo),notify}}>{children}<div className="toast-region" role="status" aria-live="polite">{notice&&<div className="cart-toast"><span>✓ {notice.message}</span>{notice.undo?<button type="button" className="toast-action" onClick={notice.undo}>Undo</button>:notice.link&&<Link to="/cart" onClick={()=>setNotice(null)}>View cart</Link>}</div>}</div></CartContext.Provider>}
export const useCart=()=>useContext(CartContext);
