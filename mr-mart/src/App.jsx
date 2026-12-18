import {siteInfo} from './data/siteInfo';
import { useEffect, useRef, useState, Component } from 'react';
import { Routes, Route, useLocation, Link, Navigate } from 'react-router-dom';
import {useAuth} from './context/AuthContext';
import Navbar from './components/Navbar';
import { useCart } from './context/CartContext';
import Footer from './components/Footer';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import Categories from './pages/Categories';
import SearchResults from './pages/SearchResults';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import OrderTracking from './pages/OrderTracking';
import OrderHistory from './pages/OrderHistory';
import Profile from './pages/Profile';
import {ForgotPassword,ResetPassword} from './pages/PasswordReset';
import {NotFound,About,Contact,Privacy,Terms} from './pages/InfoPages';
import HelpSupport from './pages/HelpSupport';
import Account from './pages/Account';
import BottomNav from './components/BottomNav';

const pages = [
  ['/', 'Home', Home], ['/signup', 'Sign Up', SignUp], ['/login', 'Login', Login],
  ['/categories', 'Categories', Categories], ['/search', 'Search Results', SearchResults],
  ['/product/:id', 'Product Details', ProductDetails], ['/wishlist', 'Wishlist', Wishlist],
  ['/cart', 'Cart', Cart], ['/checkout', 'Checkout', Checkout],
  ['/order-confirmation/:orderNumber', 'Order Confirmation', OrderConfirmation], ['/order-confirmation', 'Order Confirmation', OrderConfirmation], ['/track/:orderNumber', 'Order Tracking', OrderTracking], ['/tracking', 'Order Tracking', OrderTracking],
  ['/orders', 'Order History', OrderHistory], ['/profile', 'Profile', Profile], ['/help', 'Help & Support', HelpSupport], ['/forgot-password','Forgot Password',ForgotPassword], ['/reset-password','Reset Password',ResetPassword], ['/about','About Us',About], ['/contact','Contact',Contact], ['/privacy','Privacy Policy',Privacy], ['/terms','Terms of Service',Terms], ['/account','Account',Account],
];
function Protected({children}){const {user}=useAuth();const loc=useLocation();return user?children:<Navigate to='/login' state={{from:loc.pathname+loc.search,message:loc.pathname==='/checkout'?'Please log in or create an account to place your order':undefined}} replace/>;}
class PageError extends Component{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?<section className="panel" role="alert"><h1>Something went wrong</h1><p>We couldn't load this page. Please try again.</p><div className="actions"><button className="button" onClick={()=>this.setState({failed:false})}>Try again</button><Link className="button button-secondary" to="/">Go Home</Link></div></section>:this.props.children;}}
function PageLoading({children}){const [ready,setReady]=useState(false);useEffect(()=>{const timer=setTimeout(()=>setReady(true),220);return()=>clearTimeout(timer);},[]);return ready?children:<section className="panel page-loading" aria-busy="true" role="status"><span>Loading…</span><div aria-hidden="true"><i/><i/><i/></div></section>;}
function PrivateOrder({children}){const {user}=useAuth(),loc=useLocation();return user?children:<section className="panel"><h1>Find your order</h1><p>Log in to view your own order details securely.</p><Link to="/login" className="button" state={{from:loc.pathname}}>Login</Link><Link to="/" className="button button-secondary">Continue shopping</Link></section>;}
export default function App() {
  const { pathname } = useLocation();
  const { cartCount } = useCart();
  const mainRef = useRef(null);
  const initial = useRef(true);
  useEffect(() => {
    document.title = siteInfo.businessName;
    if (!initial.current) { window.scrollTo(0,0); mainRef.current?.focus({preventScroll:true}); }
    initial.current = false;
  }, [pathname]);
  return <div className={`app${pathname==='/checkout'?' no-bottom-nav':''}`}><Navbar cartCount={cartCount}/><main className="container main-content" id="main-content" tabIndex={-1} ref={mainRef}><PageError key={pathname}><PageLoading key={pathname}><Routes>{pages.map(([path,title,Page])=><Route key={path} path={path} element={['Checkout','Order History','Profile'].includes(title)?<Protected><Page/></Protected>:['Order Confirmation','Order Tracking'].includes(title)?<PrivateOrder><Page/></PrivateOrder>:<Page/>}/>)}<Route path="*" element={<NotFound/>}/></Routes></PageLoading></PageError></main><Footer/><BottomNav/></div>;
}
