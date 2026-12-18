import {siteInfo} from './siteInfo.js';
export const areas={
 Rawalpindi:['Saddar','Satellite Town','Bahria Town','Chaklala','Westridge'],
 Islamabad:['G-11','F-8','F-10','G-9','I-8','DHA'],
 Lahore:['Johar Town','Model Town','Gulberg','DHA','Wapda Town'],
 Karachi:['Clifton','Gulshan-e-Iqbal','DHA','North Nazimabad','Saddar'],
 Peshawar:['Hayatabad','University Town','Saddar','Gulbahar','Regi Model Town']
};
export const cities=Object.keys(areas);
export const servedCities=siteInfo.servedCities;
export const served=city=>servedCities.includes(city);
export const unavailableMessage='We do not deliver here yet. We are expanding soon!';
export const minimumOrder=siteInfo.minimumOrder;
export const validAddress=a=>Boolean(a&&['Home','Office','Other'].includes(a.label)&&a.name?.trim().length>=2&&/^03\d{2}-?\d{7}$/.test(a.phone?.trim()||'')&&areas[a.city]?.includes(a.area)&&a.addressLine?.trim().length>=8);
export function savedAddresses(user){
 return (user.addresses||[]).map((a,i)=>({...a,addressLine:a.addressLine?.startsWith('Demo address,')?'Demo House '+(i+1)+', Street 5':a.addressLine,label:a.label==='Work'?'Office':['Home','Office','Other'].includes(a.label)?a.label:'Other',name:a.name||user.name,phone:a.phone||user.phone,area:a.area||areas[a.city]?.find(x=>a.addressLine?.includes(x))||'',default:a.default??(!(user.addresses||[]).some(x=>x.default)&&i===0)}));
}
export function upsertAddress(list,a){
 const item={...a,id:a.id||'address-'+Date.now(),default:!!a.default||list.length===0};
 const next=list.some(x=>x.id===item.id)?list.map(x=>x.id===item.id?item:x):[...list,item];
 const result=item.default?next.map(x=>({...x,default:x.id===item.id})):next;
 if(!result.some(x=>x.default))result[0]={...result[0],default:true};
 return result;
}
export function deleteAddress(list,id){const next=list.filter(x=>x.id!==id);if(next.length&&!next.some(x=>x.default))next[0]={...next[0],default:true};return next;}
// Approximate city centres for local-only location lookup. Never stores coordinates.
export function nearbyCity(lat,lon){
 const centres=[['Rawalpindi',33.5651,73.0169],['Islamabad',33.6844,73.0479],['Lahore',31.5204,74.3587],['Karachi',24.8607,67.0011],['Peshawar',34.0151,71.5249]];
 const ranked=centres.map(([city,y,x])=>({city,d:Math.hypot((lat-y)*111,(lon-x)*111*Math.cos(lat*Math.PI/180))})).sort((a,b)=>a.d-b.d);
 return ranked[0].d<=35?ranked[0].city:'';
}
