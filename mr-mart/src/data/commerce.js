import {siteInfo} from './siteInfo.js';
export const priceOf=p=>p.onSale&&Number.isFinite(p.salePrice)?p.salePrice:p.price;
export const money=n=>`PKR ${Number(n||0).toLocaleString('en-PK',{maximumFractionDigits:2})}`;
export const FREE=siteInfo.freeDeliveryAbove;
export function totals(items,promo=false){const subtotal=items.reduce((s,i)=>s+i.quantity*priceOf(i.product),0);const delivery=subtotal===0||subtotal>FREE?0:siteInfo.standardDeliveryFee;const discount=promo?Math.round(subtotal*10)/100:0;return {subtotal,delivery,discount,total:subtotal+delivery-discount};}
export function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}}
export function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{}}
export const phoneValid=v=>/^03\d{2}-?\d{7}$/.test(v.trim());
export const stages=['Order Placed','Packed','Out for Delivery','Delivered'];
export const dateLabel=v=>v?new Date(v.length===10?v+'T12:00:00':v).toLocaleDateString('en-PK',{day:'numeric',month:'short',year:'numeric'}):'Not specified';
