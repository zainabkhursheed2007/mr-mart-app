import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useDelivery } from '../context/DeliveryContext';
import { useWishlist } from '../context/WishlistContext';
import { siteInfo } from '../data/siteInfo';
import { useInstallPrompt } from '../pwa';

// Mobile "Account" tab: the app-style home for account, orders, help and policies.
function Row({ to, icon, label, hint, onClick }) {
  const body = <><span className="account-row-icon"><Icon name={icon} /></span><span className="account-row-text"><strong>{label}</strong>{hint && <small>{hint}</small>}</span><Icon name="chevron" size={18} /></>;
  return to ? <Link className="account-row" to={to}>{body}</Link> : <button type="button" className="account-row" onClick={onClick}>{body}</button>;
}

export default function Account() {
  const { user, logout } = useAuth();
  const { choice, show } = useDelivery();
  const { count } = useWishlist();
  const navigate = useNavigate();
  const pwa = useInstallPrompt();
  const [iosHelp, setIosHelp] = useState(false);
  return <div className="account-page">
    <section className="account-hero">
      {user ? <>
        <span className="account-avatar" aria-hidden="true">{user.name.trim()[0]?.toUpperCase()}</span>
        <div><h1>{user.name}</h1><p>{user.email}</p>{user.phone && <p>{user.phone}</p>}</div>
      </> : <div className="account-guest">
        <h1>Welcome to {siteInfo.businessName}</h1>
        <p>Log in to place orders, track deliveries and save addresses.</p>
        <div className="account-guest-actions"><Link className="button" to="/login">Log in</Link><Link className="button button-secondary" to="/signup">Sign up</Link></div>
      </div>}
    </section>

    <section className="account-group" aria-label="Shopping">
      <h2>My shopping</h2>
      {user && <Row to="/orders" icon="box" label="My orders" hint="History, reorder and ratings" />}
      <Row to="/tracking" icon="truck" label="Track an order" />
      <Row to="/wishlist" icon="heart" label="Wishlist" hint={`${count} saved ${count === 1 ? 'item' : 'items'}`} />
      <Row onClick={show} icon="pin" label="Delivery area" hint={choice ? `${choice.area}, ${choice.city}` : 'Not set'} />
    </section>

    {user && <section className="account-group" aria-label="Account settings">
      <h2>Account</h2>
      <Row to="/profile" icon="user" label="Profile & addresses" hint="Personal info, addresses, password" />
    </section>}

    {!pwa.installed && (pwa.canInstall || pwa.ios) && <section className="account-group" aria-label="Install app">
      <h2>App</h2>
      <Row icon="download" label={`Install ${siteInfo.businessName} app`} hint="Add it to your home screen" onClick={() => pwa.canInstall ? pwa.install() : setIosHelp(v => !v)} />
      {iosHelp && <p className="account-ios-help">On iPhone: tap the <strong>Share</strong> button in Safari, then choose <strong>Add to Home Screen</strong>.</p>}
    </section>}

    <section className="account-group" aria-label="Help and information">
      <h2>Help & info</h2>
      <Row to="/help" icon="help" label="Help & support" />
      <Row to="/contact" icon="mail" label="Contact us" />
      <Row to="/about" icon="info" label="About us" />
      <Row to="/privacy" icon="doc" label="Privacy policy" />
      <Row to="/terms" icon="doc" label="Terms of service" />
    </section>

    {user && <button type="button" className="button danger-button account-logout" onClick={() => { logout(); navigate('/', { replace: true }); }}><Icon name="logout" /> Log out</button>}
    <p className="account-footer">© 2026 {siteInfo.businessName}. Made with ❤️ by Zainab.</p>
  </div>;
}
