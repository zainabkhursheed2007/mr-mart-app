import { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';
import SearchBox from './SearchBox';
import Icon from './Icon';
import {useWishlist} from '../context/WishlistContext';
import {useAuth} from '../context/AuthContext';
import {useDelivery} from '../context/DeliveryContext';
const tabRoots=['/','/categories','/cart','/wishlist','/account'];
export default function Navbar({ cartCount = 0 }) {
  const navigate = useNavigate();
  const {user,logout}=useAuth();
  const {count: wishlistCount}=useWishlist();
  const [open,setOpen]=useState(false);const menu=useRef(null),trigger=useRef(null);const location=useLocation();const {choice,show}=useDelivery();const isTab=tabRoots.includes(location.pathname);
  useEffect(()=>setOpen(false),[location.pathname]);
  useEffect(()=>{function outside(e){if(!menu.current?.contains(e.target))setOpen(false);}document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside);},[]);
  return <header className="site-header">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <div className={`header-inner container${isTab?'':' has-back'}`}>
      {!isTab&&<button type="button" className="mobile-back" aria-label="Go back" onClick={()=>window.history.state?.idx>0?navigate(-1):navigate('/')}><Icon name="back" size={26}/></button>}
      <Logo size="tiny" />
      <button type="button" className="mobile-location" onClick={show} aria-label={choice?`Delivering to ${choice.area}, ${choice.city}. Change delivery area`:'Choose delivery area'}><Icon name="pin" size={18}/><span><small>Deliver to</small><strong>{choice?`${choice.area}, ${choice.city}`:'Choose area'}</strong></span><span aria-hidden="true" className="mobile-location-caret">▾</span></button>
      <SearchBox className="search-form" label="Navbar search groceries"/> 
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/categories"><Icon name="grid"/>Categories</NavLink>
        <NavLink to="/wishlist" aria-label={`Wishlist, ${wishlistCount} saved items`}><Icon name="heart"/>Wishlist <span className="count">{wishlistCount}</span></NavLink>
        <NavLink to="/cart" aria-label={`Cart, ${cartCount} items`}><Icon name="cart"/>Cart <span className="count">{cartCount}</span></NavLink>
        <NavLink to="/help"><Icon name="help"/>Help</NavLink>
        {user?<div className="account-menu" ref={menu} onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus();}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}><button type="button" className="account-trigger" ref={trigger} aria-expanded={open} aria-controls="account-links" onClick={()=>setOpen(v=>!v)}><Icon name="user"/>{user.name.split(/\s+/)[0]} <span aria-hidden="true">▾</span></button>{open&&<div className="account-links" id="account-links"><NavLink to="/profile" onClick={()=>setOpen(false)}>Profile</NavLink><NavLink to="/orders" onClick={()=>setOpen(false)}>Order History</NavLink><button type="button" onClick={()=>{setOpen(false);logout();navigate('/',{replace:true});}}>Logout</button></div>}</div>:<NavLink to="/login"><Icon name="user"/>Login</NavLink>}
      </nav>
    </div>
  </header>;
}
