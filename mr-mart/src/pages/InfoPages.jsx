import {Link} from 'react-router-dom';
import Logo from '../components/Logo';
import SearchBox from '../components/SearchBox';
import BusinessPage,{ContactDetails,SupportEmail,PolicyContents,PolicySections} from '../components/BusinessPage';
import {siteInfo,cityList,studentNotice} from '../data/siteInfo';
import {money} from '../data/commerce';

export function NotFound(){return <section className="panel not-found"><Logo size="big"/><div aria-hidden="true" className="empty-symbol">🔍</div><h1>Page not found</h1><p>Sorry, we couldn't find the page you were looking for. Let's get you back to shopping.</p><SearchBox label="Search groceries" visibleLabel placeholder="Search for groceries"/><div className="actions"><Link className="button" to="/">Go Home</Link><Link className="button button-secondary" to="/categories">Browse Categories</Link></div></section>;}

export function About(){
  return <BusinessPage title="About Us" description={siteInfo.tagline}>
    <section className="business-section">
      <h2>Welcome to {siteInfo.businessName}</h2>
      <p>Grocery shopping should be the easy part of your day. We created {siteInfo.businessName} to bring the familiar feel of a neighbourhood grocery store to your phone or computer.</p>
      <p>From fresh fruit and vegetables to milk, bread, rice and household essentials, we bring everyday favourites together in one place. Whether you are looking after your family, working a busy schedule or shopping from the comfort of home, we want you to feel right at home.</p>
    </section>
    <section className="business-section">
      <h2>What matters to us</h2>
      <div className="business-highlights">
        <div><span aria-hidden="true">🥬</span><h3>Fresh every day</h3><p>Everyday groceries, with freshness in mind.</p></div>
        <div><span aria-hidden="true">🚚</span><h3>Fast delivery</h3><p>Convenient delivery choices that fit your day.</p></div>
        <div><span aria-hidden="true">🛒</span><h3>Fair prices</h3><p>Clear prices so you can shop with confidence.</p></div>
      </div>
    </section>
    <section className="business-section">
      <h2>How we work</h2>
      <ol className="business-steps">
        <li><strong>Browse your groceries.</strong> Choose the items you need.</li>
        <li><strong>Place your order.</strong> Select an address, delivery slot and payment method.</li>
        <li><strong>Follow your delivery.</strong> Track your order as its status changes.</li>
      </ol>
    </section>
    <p className="business-credit">Made with love by Zainab</p>
  </BusinessPage>;
}

export function Contact(){
  return <BusinessPage title="Contact" description="We are here to make grocery shopping easier.">
    <section className="business-section">
      <h2>Get in touch</h2>
      <p>Have a question about an order, a product or your account? Let us know what you need help with.</p>
      <ContactDetails><p><strong>Chat with us:</strong> <Link to="/help#contact-form">Use the contact form</Link>.</p></ContactDetails>
    </section>
    <section className="business-section">
      <h2>Order enquiries</h2>
      <p>Include your order number and a short description of the issue. Report damaged or incorrect items within {siteInfo.reportWithinHours} hours through Help &amp; Support.</p>
      <div className="actions"><Link className="button" to="/help#contact-form">Contact form</Link><Link className="button button-secondary" to="/help">Help &amp; Support</Link></div>
    </section>
  </BusinessPage>;
}

export function Privacy(){
  const sections=[
    {id:'what-we-collect',title:'What we collect',body:<><p>When you create an account or place an order, we use your name, email, phone number, delivery address and order history. Your account password, cart, wishlist and delivery preferences are also saved in your browser.</p><p>If you choose to use your current location, your browser asks for permission. The location is used to estimate your city; exact coordinates are not saved.</p></>},
    {id:'why-we-collect',title:'Why we use your information',body:<p>We use these details to prepare your order and delivery information, help you manage your account, remember your choices and improve your shopping experience.</p>},
    {id:'where-data-is-kept',title:'Where your information is kept',body:<><p>Your information is saved on your device in the browser. It is not sent to an account or order database on our servers. Other people who use the same browser may be able to access it. Use fictional account details and a password you do not use elsewhere.</p><p>We never sell your personal data.</p></>},
    {id:'payment-information',title:'Payment details',body:<p>No real payment is collected on this site. Card numbers, expiry dates, security codes and payment wallet numbers are not saved. Please do not enter real payment details. Only your selected payment method is included in your order record.</p>},
    {id:'manage-data',title:'Manage or clear your information',body:<><p>You can edit your personal information and delete saved addresses from your <Link to="/profile">Profile</Link>. Deleting a saved address does not remove address details from past orders.</p><p>To remove all locally saved information, clear this website’s site data in your browser settings. This also removes saved accounts, cart items, preferences and order history on that device.</p></>},
    {id:'privacy-questions',title:'Questions about privacy',body:<p>If you have a question about your information, contact us at <SupportEmail/>. Our support hours are {siteInfo.supportHours}.</p>},
  ];
  return <BusinessPage title="Privacy Policy" description="Your information matters. Here is how we use and look after it." updated>
    <PolicyContents sections={sections}/><PolicySections sections={sections}/>
  </BusinessPage>;
}

export function Terms(){
  const sections=[
    {id:'ordering-delivery',title:'Ordering and delivery areas',body:<><p>Browse the store freely. To place an order, sign in or create an account and provide a complete delivery address. Our listed delivery cities are {cityList}.</p><p>The minimum basket subtotal is {money(siteInfo.minimumOrder)}. The standard delivery fee is {money(siteInfo.standardDeliveryFee)}. Delivery is free when your basket subtotal is above {money(siteInfo.freeDeliveryAbove)}, before any discount.</p></>},
    {id:'delivery-estimates',title:'Delivery times',body:<p>Our estimated delivery time is {siteInfo.deliveryTime}. You may also choose an available delivery date and time slot at checkout. Timing is an estimate, not a guarantee.</p>},
    {id:'prices-stock',title:'Prices, availability and substitutions',body:<><p>All prices are in Pakistani rupees (PKR). Prices and stock availability may change. Review your basket and total before placing an order.</p><p>If an item is out of stock, you can choose a similar available product instead. Items are not automatically substituted or added to your order without your choice.</p></>},
    {id:'payment-methods',title:'Payment methods',body:<p>You can select {new Intl.ListFormat('en').format(siteInfo.paymentMethods)} at checkout. No real payments are collected; do not enter real payment details.</p>},
    {id:'cancel-order',title:'Cancelling an order',body:<p>Open <Link to="/tracking">Order Tracking</Link> to cancel while your order status is <strong>Order Placed</strong>. Once packing starts or the order progresses further, cancellation is no longer available.</p>},
    {id:'problem-with-order',title:'Damaged or incorrect items',body:<p>Please report damaged or incorrect items within {siteInfo.reportWithinHours} hours through <Link to="/help">Help &amp; Support</Link>. Include your order number and explain what went wrong so we can understand the issue.</p>},
    {id:'account-responsibility',title:'Your account',body:<p>Keep your account information accurate, protect your password and review your address and order details before confirming. Sign out when using a shared device. For account questions, use <SupportEmail/>.</p>},
  ];
  return <BusinessPage title="Terms of Service" description="A few simple things to know when shopping with us." updated>
    <PolicyContents sections={sections}/><PolicySections sections={sections}/>
    <p className="student-notice">{studentNotice}</p>
  </BusinessPage>;
}
