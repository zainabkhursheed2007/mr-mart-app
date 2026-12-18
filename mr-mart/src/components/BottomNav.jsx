import { NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

// App-style tab bar shown on phones (hidden on wide screens by mobile.css).
const accountPaths = ['/account', '/profile', '/orders', '/login', '/signup', '/help', '/about', '/contact', '/privacy', '/terms', '/tracking', '/track', '/forgot-password', '/reset-password'];

export default function BottomNav() {
  const { pathname } = useLocation();
  const { cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const tabs = [
    { to: '/', label: 'Home', icon: 'home', active: pathname === '/' },
    { to: '/categories', label: 'Categories', icon: 'grid', active: pathname.startsWith('/categories') || pathname.startsWith('/search') },
    { to: '/cart', label: 'Cart', icon: 'cart', active: pathname === '/cart', badge: cartCount },
    { to: '/wishlist', label: 'Wishlist', icon: 'heart', active: pathname === '/wishlist', badge: wishlistCount },
    { to: '/account', label: 'Account', icon: 'user', active: accountPaths.some(p => pathname === p || pathname.startsWith(p + '/')) },
  ];
  return <nav className="bottom-nav" aria-label="App navigation">
    {tabs.map(t => <NavLink key={t.to} to={t.to} end className={() => 'bottom-nav-tab' + (t.active ? ' is-active' : '')} aria-current={t.active ? 'page' : undefined} aria-label={t.badge ? `${t.label}, ${t.badge} items` : t.label}>
      <span className="bottom-nav-icon"><Icon name={t.icon} size={24} />{t.badge > 0 && <span className="bottom-nav-badge" aria-hidden="true">{t.badge > 99 ? '99+' : t.badge}</span>}</span>
      <span className="bottom-nav-label" aria-hidden="true">{t.label}</span>
    </NavLink>)}
  </nav>;
}
