import {useState,useId} from 'react';
import {useOrders} from '../context/OrderContext';
import {useAuth} from '../context/AuthContext';
export default function OrderRating({order}){
 const {rate}=useOrders(),{user}=useAuth(),[stars,setStars]=useState(0),[comment,setComment]=useState(''),id=useId();
 if(order.status!=='Delivered')return null;
 return <section className="order-rating"><h3>Rate your order</h3>{order.rating?<p role="status">✓ Thank you for rating your order! {'★'.repeat(order.rating.stars)} ({order.rating.stars}/5)</p>:<form onSubmit={e=>{e.preventDefault();if(stars)rate(order.orderNumber,user.id,stars,comment);}}><fieldset className="rating-options"><legend>How was your experience?</legend>{[1,2,3,4,5].map(n=><label key={n} className={n<=stars?'selected-star':''}><input type="radio" name={id} value={n} aria-label={n+' star'+(n===1?'':'s')} checked={stars===n} onChange={()=>setStars(n)}/><span aria-hidden="true">★</span><span>{n}</span></label>)}</fieldset><label className="stack-label">Comment (optional)<textarea rows={2} maxLength={500} value={comment} onChange={e=>setComment(e.target.value)} placeholder="Tell us about your experience"/></label><button className="button" disabled={!stars}>Submit rating</button></form>}</section>;
}
