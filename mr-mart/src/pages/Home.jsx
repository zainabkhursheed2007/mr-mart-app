import {siteInfo,cityList} from '../data/siteInfo';
import {money} from '../data/commerce';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import SearchBox from '../components/SearchBox';
import { categories } from '../data/categories';
import { products } from '../data/products';
const deals = products.filter(p => p.onSale === true);
const popular = products.filter(p => p.inStock).sort((a,b) => b.rating - a.rating || a.id - b.id).slice(0,8);
const cities = siteInfo.servedCities;
export default function Home() {
  const [area,setArea] = useState('');
  const [result,setResult] = useState(null);
  function checkArea(event) {
    event.preventDefault();
    const value = area.trim();
    const city = cities.find(c => c.toLowerCase() === value.toLowerCase());
    setResult(city ? {ok:true,text:`Delivery is available in ${city}!`} : {ok:false,text:value ? `Delivery to ${value} is not available yet.` : 'Please enter your city.'});
  }
  return <div className="home-page">
    <section className="hero" aria-labelledby="hero-title">
      <div><Logo size="big" className="hero-logo"/><p className="eyebrow">{siteInfo.tagline}</p><h1 id="hero-title">Fresh groceries, delivered to your door.</h1><p>Shop everyday essentials for your family without leaving home.</p>
      <SearchBox className="hero-search" label="Find your groceries" visibleLabel placeholder="Try milk, rice or apples"/>
      <div className="actions"><Link className="button" to="/categories">Browse categories</Link><a className="button button-secondary" href="#deals">Today's deals</a></div></div>
      <aside className="hero-note"><span className="hero-icon"><Icon name="truck" size={40}/></span><h2>Delivery made easy</h2><ul className="delivery-benefits"><li><span aria-hidden="true">🚚</span><div><strong>Free delivery</strong><br/>On orders above {money(siteInfo.freeDeliveryAbove)}</div></li><li><span aria-hidden="true">⏱️</span><div><strong>{siteInfo.deliveryTime[0].toUpperCase()+siteInfo.deliveryTime.slice(1)}</strong><br/>Estimated delivery time</div></li><li><span aria-hidden="true">💵</span><div><strong>Cash on delivery</strong><br/>Pay when your order arrives</div></li></ul><p className="prototype-note">Sample delivery terms for this prototype.</p></aside>
    </section>
    <section className="section-block area-section" aria-labelledby="area-title"><div><h2 id="area-title">Do we deliver to you?</h2><p>Delivery areas: {cityList}.</p></div><form onSubmit={checkArea}><label htmlFor="delivery-city">Your city</label><div className="home-input-row"><input id="delivery-city" list="delivery-cities" value={area} onChange={e=>{setArea(e.target.value);setResult(null);}} placeholder="Enter your city"/><datalist id="delivery-cities">{cities.map(city=><option key={city} value={city}/>)}</datalist><button className="button" type="submit">Check</button></div><div role="status" aria-live="polite">{result && <div className={`area-result ${result.ok?'status-success':'status-error'}`}><span aria-hidden="true">{result.ok?'✓ ':'! '}</span>{result.text}</div>}</div></form></section>
    <section className="section-block" aria-labelledby="category-title"><div className="section-heading"><h2 id="category-title">Shop by Category</h2><Link to="/categories">View all categories</Link></div><div className="category-grid">{categories.map(category=><CategoryCard key={category.id} category={category}/>)}</div></section>
    <section className="section-block" id="deals" aria-labelledby="deals-title"><div className="section-heading"><h2 id="deals-title">Deals of the Day</h2><span className="badge badge-deal">★ Special savings</span></div><div className="product-grid">{deals.map(product=><ProductCard key={product.id} product={product}/>)}</div></section>
    <section className="section-block" aria-labelledby="popular-title"><div className="section-heading"><h2 id="popular-title">Popular Products</h2><Link to="/categories">Explore more</Link></div><p>Our top-rated, available groceries.</p><div className="product-grid">{popular.map(product=><ProductCard key={product.id} product={product}/>)}</div></section>
    <section className="section-block" aria-labelledby="steps-title"><h2 id="steps-title">How it works</h2><ol className="shopping-steps">{[['grid','Browse','Find your favourite groceries.'],['cart','Order','Add items to your cart.'],['truck','Delivered at your door','Receive your groceries at home.']].map(([icon,title,description])=><li key={title}><span className="step-icon"><Icon name={icon} size={32}/></span><h3>{title}</h3><p>{description}</p></li>)}</ol></section>
    <section className="section-block closing-banner"><div><h2>Make grocery day a little brighter.</h2><p>Everything your kitchen needs, all in one place.</p></div><Link className="button" to="/categories">Start Shopping <Icon name="arrow"/></Link></section>
  </div>;
}
