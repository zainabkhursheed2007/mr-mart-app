import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import {OrderProvider} from './context/OrderContext';
import './styles/global.css';
import './styles/mobile.css';
import { setupPWA } from './pwa';
import {DeliveryProvider} from './context/DeliveryContext';

// Remove the retired setting from browsers that used the previous version.
try { localStorage.removeItem('mrmart-text-size'); } catch {}

setupPWA();

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><AuthProvider><CartProvider><WishlistProvider><OrderProvider><DeliveryProvider><App /></DeliveryProvider></OrderProvider></WishlistProvider></CartProvider></AuthProvider></BrowserRouter></React.StrictMode>
);
