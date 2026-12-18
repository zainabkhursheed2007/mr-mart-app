import {useState,useId} from 'react';
import {Field,useFields} from './AuthForm';
import {useDelivery} from '../context/DeliveryContext';
import {areas,cities,nearbyCity,validAddress,served,unavailableMessage} from '../data/delivery';
import {phoneValid} from '../data/commerce';
export default function AddressForm({initial={},onSave,onCancel,label='Save address'}){
 const {choice}=useDelivery(),uid=useId(),city=initial.city||choice?.city||'',area=initial.area||(choice?.city===city?choice.area:'')||'';
 const {values,touched,change,blur}=useFields({label:initial.label||'Home',name:initial.name||'',phone:initial.phone||'',city,area,addressLine:initial.addressLine||'',landmark:initial.landmark||'',note:initial.note||'',default:!!initial.default});
 const [locationText,setLocationText]=useState(''),[locating,setLocating]=useState(false);
 const errors={name:values.name.trim().length>=2?'':'Enter the receiver’s full name.',phone:phoneValid(values.phone)?'':'Enter a Pakistani mobile number like 0300-1234567.',city:cities.includes(values.city)?'':'Select your city.',area:areas[values.city]?.includes(values.area)?'':'Select your area or sector.',addressLine:values.addressLine.trim().length>=8?'':'Enter house or flat number and street.'};
 const valid=validAddress(values);
 function changeCity(v){change('city',v);change('area','');}
 function locate(){if(!navigator.geolocation){setLocationText('⚠ Location is unavailable in this browser. Please choose your city.');return;}setLocating(true);setLocationText('Finding your approximate city…');navigator.geolocation.getCurrentPosition(({coords})=>{setLocating(false);const c=nearbyCity(coords.latitude,coords.longitude);if(c){changeCity(c);setLocationText('✓ Approximate city selected. Please verify it and choose your area.');}else setLocationText('⚠ We could not identify your city. Please choose it manually.');},err=>{setLocating(false);setLocationText(err.code===1?'⚠ Location permission denied. Please choose your city manually.':'⚠ Location could not be found. Please choose your city manually.');},{timeout:10000,maximumAge:60000});}
 return <form className="delivery-address-form" noValidate onSubmit={e=>{e.preventDefault();if(valid)onSave({...initial,...values,name:values.name.trim(),phone:values.phone.trim(),addressLine:values.addressLine.trim(),country:'Pakistan'});}}>
 <fieldset className="address-label-types"><legend>Address label *</legend>{['Home','Office','Other'].map(v=><label key={v}><input type="radio" name={uid+'-label'} checked={values.label===v} onChange={()=>change('label',v)}/>{v}</label>)}</fieldset>
 <button className="button button-secondary" type="button" disabled={locating} onClick={locate}>📍 {locating?'Finding location…':'Use my current location'}</button><p role="status" className="small-text">{locationText}</p>
 {[
 ['name','Receiver name','e.g. Ayesha Khan'],['phone','Phone number','0300-1234567'],['city','City','Select your city'],['area','Area / Sector / Society','Select your area'],['addressLine','House or flat number and street','House 12, Street 5']
 ].map(([n,l,placeholder])=><Field key={n} name={uid+n} label={l} value={values[n]} onChange={(_,v)=>n==='city'?changeCity(v):change(n,v)} onBlur={()=>blur(n)} error={errors[n]} touched={touched[n]} options={n==='city'?cities:n==='area'?(areas[values.city]||[]):undefined} type={n==='phone'?'tel':'text'} placeholder={placeholder}/>)}
 {values.city&&!served(values.city)&&<p className="delivery-warning">⚠ {unavailableMessage}</p>}
 <label className="stack-label">Nearest landmark (optional)<input placeholder="Near Jamia Masjid" value={values.landmark} onChange={e=>change('landmark',e.target.value)}/></label>
 <label className="stack-label">Delivery instructions (optional)<textarea placeholder="Call on arrival" value={values.note} onChange={e=>change('note',e.target.value)} rows={2}/></label>
 <label className="auth-check"><input type="checkbox" checked={values.default} onChange={e=>change('default',e.target.checked)}/>Make this my default address</label>
 <div className="actions"><button className="button" disabled={!valid}>{label}</button>{onCancel&&<button className="button button-secondary" type="button" onClick={onCancel}>Cancel</button>}</div></form>;
}
