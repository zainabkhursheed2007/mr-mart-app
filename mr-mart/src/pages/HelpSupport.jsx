import {useState,useEffect,useRef} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {Field,useFields,emailError,SubmitButton} from '../components/AuthForm';
import BusinessPage,{ContactDetails,SupportEmail} from '../components/BusinessPage';
import {siteInfo,cityList} from '../data/siteInfo';
import {money} from '../data/commerce';

const faqs={
  'Ordering':[
    ['How do I place an order?','Browse groceries, add items to your cart, then sign in and complete checkout with your address, delivery slot and payment method.'],
    ['What is the minimum order amount?',`Your basket subtotal must be at least ${money(siteInfo.minimumOrder)} before you can check out.`],
    ['Can I cancel an order?','Open Order Tracking and choose Cancel order while the status is Order Placed. You cannot cancel once packing starts.'],
    ['What if an item is out of stock?','Choose a similar available item. We do not automatically substitute items in your order.'],
  ],
  'Delivery':[
    ['What is the delivery fee?',`The standard delivery fee is ${money(siteInfo.standardDeliveryFee)}. Delivery is free for basket subtotals above ${money(siteInfo.freeDeliveryAbove)}, before discounts.`],
    ['Where do you deliver?',`Our listed delivery cities are ${cityList}.`],
    ['How long does delivery take?',`The estimated delivery time is ${siteInfo.deliveryTime}. You can also select an available date and time slot at checkout. Times are estimates, not guarantees.`],
    ['How do I track my order?','Sign in and open Order History, then select Track order. The Order Tracking link also guides you to your order history.'],
  ],
  'Payments':[
    ['Which payment methods can I use?',`Choose ${new Intl.ListFormat('en').format(siteInfo.paymentMethods)}. No real payment is collected or payment details saved. Please do not enter real payment details.`],
  ],
  'Returns and Refunds':[
    ['What if my groceries arrive damaged or I receive the wrong item?',`Report the problem within ${siteInfo.reportWithinHours} hours using the contact form under Help & Support. Include your order number and a short description of the issue.`],
  ],
  'Account':[
    ['How can I change my password?','Open Profile and select Change password.'],
    ['I forgot my password. What should I do?','Select Forgot password on the Login page, enter your email, then open the reset link shown on screen to choose a new password. No email is sent automatically.'],
    ['How can I update my delivery address?','Go to Profile, select Saved addresses and edit or delete an address. You can also add or update an address at checkout.'],
  ],
};
export default function HelpSupport(){
  const [query,setQuery]=useState(''),[open,setOpen]=useState(''),[busy,setBusy]=useState(false),[reference,setReference]=useState('');
  const {values,touched,change,blur}=useFields({name:'',email:'',topic:'',message:''});
  const timer=useRef(), contactRef=useRef();
  const location=useLocation();
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  useEffect(()=>{if(location.hash==='#contact-form'){contactRef.current?.scrollIntoView({block:'start'});contactRef.current?.focus({preventScroll:true});}},[location.hash]);
  const errors={name:values.name.trim().length>=2?'':'Enter your name.',email:emailError(values.email),topic:values.topic?'':'Choose a topic.',message:values.message.trim().length>=10?'':'Enter at least 10 characters.'};
  const valid=!Object.values(errors).some(Boolean);
  const filtered=Object.entries(faqs).map(([topic,entries])=>[topic,entries.filter(([q,a])=>`${topic} ${q} ${a}`.toLowerCase().includes(query.trim().toLowerCase()))]).filter(([,entries])=>entries.length);
  function submit(e){
    e.preventDefault();if(!valid||busy)return;setBusy(true);setReference('');
    timer.current=setTimeout(()=>{setBusy(false);setReference('HELP-'+Date.now().toString().slice(-8));},1000);
  }
  return <BusinessPage title="Help & Support" description="How can we help you today?">
    <section className="business-section">
      <h2>Contact information</h2>
      <ContactDetails><p><strong>Chat with us:</strong> <a href="#contact-form">Use the contact form</a>.</p></ContactDetails>
      <div className="actions"><Link className="button button-secondary" to="/tracking">Track Order</Link><Link className="button button-secondary" to="/orders">Order History</Link></div>
    </section>
    <section className="business-section">
      <h2>Frequently asked questions</h2>
      <label className="stack-label">Search FAQs<input type="search" value={query} onChange={e=>{setQuery(e.target.value);setOpen('');}} placeholder="Search delivery, payments, account…"/></label>
      {!filtered.length?<div className="commerce-empty"><h3>No answers found</h3><p>Try another search or use the contact form below.</p></div>:filtered.map(([topic,entries])=><section className="faq-topic" key={topic}><h3>{topic}</h3>{entries.map(([q,a])=>{const id='faq-'+topic.replace(/\W/g,'')+'-'+faqs[topic].findIndex(([question])=>question===q);return <div className="faq-item" key={q}><button type="button" aria-expanded={open===q} aria-controls={id} onClick={()=>setOpen(open===q?'':q)}>{q}<span aria-hidden="true">{open===q?'−':'+'}</span></button><div id={id} hidden={open!==q}><p>{a}</p></div></div>;})}</section>)}
    </section>
    <section className="business-section help-contact" id="contact-form" ref={contactRef} tabIndex={-1}>
      <h2>Contact us</h2>
      <p>Tell us how we can help. The form prepares a reference on this device; it does not send an email automatically. For support, email <SupportEmail/>.</p>
      <form noValidate onSubmit={submit}>
        <fieldset disabled={busy}>
          { [['name','Name'],['email','Email'],['topic','Topic']].map(([n,l])=><Field key={n} name={'support-'+n} label={l} value={values[n]} onChange={(_,v)=>{change(n,v);setReference('');}} onBlur={()=>blur(n)} error={errors[n]} touched={touched[n]} options={n==='topic'?Object.keys(faqs):undefined} type={n==='email'?'email':'text'}/>)}
          <label className="stack-label" htmlFor="support-message">Message<textarea id="support-message" rows={5} value={values.message} onChange={e=>{change('message',e.target.value);setReference('');}} onBlur={()=>blur('message')} aria-invalid={!!touched.message&&!!errors.message} aria-describedby="message-feedback"/></label>
          <p id="message-feedback" className={errors.message?'field-error':'field-valid'} aria-live="polite">{touched.message?(errors.message?'⚠ '+errors.message:'✓ Valid'):''}</p>
        </fieldset>
        <SubmitButton busy={busy} valid={valid}>Send message</SubmitButton>
        {reference&&<div role="status" className="contact-success"><strong>✓ Thank you! Your enquiry is ready.</strong><p>Reference: {reference}</p><p>No message has been sent automatically. To request support, email <SupportEmail/>. Our support hours are {siteInfo.supportHours}.</p></div>}
      </form>
    </section>
  </BusinessPage>;
}
