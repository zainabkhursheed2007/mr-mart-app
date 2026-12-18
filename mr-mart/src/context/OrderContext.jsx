import {createContext,useContext,useState,useEffect,useRef} from 'react';
import {orders as samples} from '../data/orders';
import {read,write,stages,priceOf,totals} from '../data/commerce';
const Context=createContext(null),key='mrmart-orders-v1', interval=12000;
function advance(o,now){if(!o.simulated||o.status==='Cancelled'||o.status==='Delivered')return o;const index=Math.min(3,Math.floor((now-o.createdAt)/interval));if(index<=stages.indexOf(o.status))return o;return {...o,status:stages[index],stageTimes:stages.slice(0,index+1).map((_,i)=>new Date(o.createdAt+i*interval).toISOString())};}
export function OrderProvider({children}){const [orders,setOrders]=useState(()=>{const saved=read(key,null);return (Array.isArray(saved)?saved:samples).map(o=>advance(o,Date.now()));}),[notice,setNotice]=useState('');const timer=useRef();
useEffect(()=>write(key,orders),[orders]);useEffect(()=>{const tick=setInterval(()=>setOrders(old=>{const next=old.map(o=>advance(o,Date.now()));return next.some((o,i)=>o!==old[i])?next:old;}),1000);return()=>clearInterval(tick);},[]);
function notify(text){clearTimeout(timer.current);setNotice(text);timer.current=setTimeout(()=>setNotice(''),4000);}
useEffect(()=>()=>clearTimeout(timer.current),[]);
function place(user,items,promo,address,date,slot,paymentMethod){const year=new Date().getFullYear();let n=1;while(orders.some(o=>o.orderNumber===`MM-${year}-${String(n).padStart(4,'0')}`))n++;const orderNumber=`MM-${year}-${String(n).padStart(4,'0')}`,now=Date.now();const order={id:orderNumber,orderNumber,userId:user.id,date:new Date(now).toISOString(),createdAt:now,simulated:true,status:'Order Placed',stageTimes:[new Date(now).toISOString()],items:items.map(({product:p,quantity})=>({productId:p.id,name:p.name,unit:p.unit,quantity,price:priceOf(p),subtotal:priceOf(p)*quantity})),...totals(items,promo),address:{...address},deliveryDate:date,slot,paymentMethod};setOrders(old=>[order,...old]);return order;}
function cancel(number,userId){setOrders(old=>old.map(o=>o.orderNumber===number&&o.userId===userId&&o.status==='Order Placed'?{...o,status:'Cancelled'}:o));}
function rate(number,userId,stars,comment){if(!Number.isInteger(stars)||stars<1||stars>5)return;setOrders(old=>old.map(o=>o.orderNumber===number&&o.userId===userId&&o.status==="Delivered"&&!o.rating?{...o,rating:{stars,comment:comment.trim().slice(0,500)}}:o));notify("Thank you for rating your order!");}
return <Context.Provider value={{orders,place,cancel,rate,notify}}>{children}<div className="order-toast" role="status" aria-live="polite">{notice&&<div className="cart-toast">✓ {notice}</div>}</div></Context.Provider>}
export const useOrders=()=>useContext(Context);
