import {useState,useEffect,useId,useRef} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {products} from '../data/products';
import Icon from './Icon';
const KEY='mr-mart-recent-searches';
function readRecent(){try{const r=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(r)?r.filter(x=>typeof x==='string').slice(0,5):[];}catch{return [];}}
export default function SearchBox({label='Search groceries',visibleLabel=false, className='',placeholder='Search groceries'}){
  const location=useLocation(), navigate=useNavigate(), id=useId(), input=useRef(null);
  const [query,setQuery]=useState(''),[open,setOpen]=useState(false),[recent,setRecent]=useState(readRecent);
  useEffect(()=>{setQuery(location.pathname==='/search'?new URLSearchParams(location.search).get('q')||'':'');setOpen(false);},[location.pathname,location.search]);
  const suggestions=query.trim()?products.filter(p=>p.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0,5):[];
  function submit(value){const q=value.trim();if(q){const next=[q,...readRecent().filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,5);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{}setRecent(next);}setOpen(false);setQuery(q);navigate('/search'+(q?'?'+new URLSearchParams({q}):''));}
  function clear(){try{localStorage.removeItem(KEY);}catch{}setRecent([]);input.current?.focus();}
  return <form className={`catalog-search ${className}`} role="search" aria-label={label} onSubmit={e=>{e.preventDefault();submit(query);}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}} onKeyDown={e=>{if(e.key==='Escape'){input.current?.focus();setOpen(false);}}}>
    <label className={visibleLabel?'catalog-search-label':'sr-only'} htmlFor={id}>{label}</label>
    <div className="catalog-search-row"><div className="catalog-search-input"><input ref={input} id={id} type="search" autoComplete="off" placeholder={placeholder} value={query} onFocus={()=>{setRecent(readRecent());setOpen(true);}} onClick={()=>setOpen(true)} onChange={e=>{setQuery(e.target.value);setOpen(true);}} aria-describedby={`${id}-hint`}/><span id={`${id}-hint`} className="sr-only">Press Enter to search. Tab to recent searches and suggestions.</span>
      {open&&(recent.length>0||suggestions.length>0)&&<div className="search-dropdown" aria-label="Search suggestions">{suggestions.length>0&&<><strong>Suggestions</strong>{suggestions.map(p=><button type="button" key={p.id} onClick={()=>submit(p.name)}>{p.name}</button>)}</>}{recent.length>0&&<><div className="search-recent-heading"><strong>Recent searches</strong><button type="button" onClick={clear}>Clear</button></div>{recent.map(s=><button type="button" key={s} onClick={()=>submit(s)}>{s}</button>)}</>}</div>}</div><button className="button search-button" type="submit"><Icon name="search"/> Search</button></div>
  </form>;
}
