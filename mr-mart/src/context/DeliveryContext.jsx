import {siteInfo} from '../data/siteInfo';
import {createContext,useContext,useState,useEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import {read,write} from '../data/commerce';
import {areas,cities,served,unavailableMessage} from '../data/delivery';
import Logo from '../components/Logo';
const Context=createContext(null);
export function DeliveryProvider({children}){
 const loc=useLocation();const [choice,setChoice]=useState(()=>{const v=read('mrmart-delivery',null);return v&&areas[v.city]?.includes(v.area)?v:null;});
 const [seen,setSeen]=useState(()=>read('mrmart-welcome-seen',false));const [open,setOpen]=useState(!seen&&loc.pathname==='/');
 const [city,setCity]=useState(choice?.city||''),[area,setArea]=useState(choice?.area||'');const ref=useRef(null);
 useEffect(()=>{if(!seen&&loc.pathname==='/')setOpen(true);},[seen,loc.pathname]);
 function dismiss(){setSeen(true);write('mrmart-welcome-seen',true);setOpen(false);}
 function show(){setCity(choice?.city||'');setArea(choice?.area||'');setOpen(true);}
 function save(e){e.preventDefault();if(!areas[city]?.includes(area))return;const next={city,area};setChoice(next);write('mrmart-delivery',next);dismiss();}
 useEffect(()=>{if(!open)return;const dialog=ref.current,previous=document.activeElement;dialog.showModal();dialog.querySelector("select")?.focus();return()=>{dialog.close();if(previous?.isConnected)previous.focus();};},[open]);
 return <Context.Provider value={{choice,show,blocked:!!choice&&!served(choice.city)}}>{children}{open&&<dialog className="welcome-dialog" ref={ref} aria-labelledby="welcome-title" onCancel={e=>{e.preventDefault();dismiss();}} onKeyDown={e=>{if(e.key!=='Tab')return;const els=[...ref.current.querySelectorAll('a[href],button:not(:disabled),select:not(:disabled)')];if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1)?.focus();}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0]?.focus();}}}><div className="auth-logo"><Logo size="big"/></div><h1 id="welcome-title">Welcome to {siteInfo.businessName}!</h1><p>Tell us where to deliver so we can show you what is available</p><form onSubmit={save}><label className="stack-label">City<select aria-label="City" autoFocus value={city} onChange={e=>{setCity(e.target.value);setArea('');}}><option value="">Choose your city</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label><label className="stack-label">Area<select aria-label="Area" disabled={!city} value={area} onChange={e=>setArea(e.target.value)}><option value="">Choose your area</option>{(areas[city]||[]).map(a=><option key={a}>{a}</option>)}</select></label>{city&&!served(city)&&<p className="delivery-warning" role="status">⚠ {unavailableMessage}</p>}<button className="button full-button" disabled={!city||!area}>Continue</button><button className="auth-text-button browse-dismiss" type="button" onClick={dismiss}>Just browsing for now</button></form></dialog>}</Context.Provider>;
}
export const useDelivery=()=>useContext(Context);
