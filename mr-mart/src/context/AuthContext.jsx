import {siteInfo} from '../data/siteInfo';
import {createContext,useContext,useState,useRef,useEffect} from 'react';
import {users} from '../data/users';
import {read,write} from '../data/commerce';
const AuthContext=createContext(null),key='mrmart-demo-session',accountsKey='mrmart-demo-accounts-v2';
const publicUser=({password,...u})=>u;
function initialAccounts(){const stored=read(accountsKey,null);return Array.isArray(stored)?stored:users;}
function initialId(){try{return read(key,null)??JSON.parse(sessionStorage.getItem(key));}catch{return null;}}
export function AuthProvider({children}){const [accounts,setAccounts]=useState(initialAccounts),[id,setId]=useState(initialId),[notice,setNotice]=useState('');const timer=useRef();const account=accounts.find(u=>u.id===id),user=account?publicUser(account):null;
useEffect(()=>write(accountsKey,accounts),[accounts]);useEffect(()=>()=>clearTimeout(timer.current),[]);
function notify(message){clearTimeout(timer.current);setNotice(message);timer.current=setTimeout(()=>setNotice(''),4500);}
function session(a,remember=false){setId(a.id);try{localStorage.removeItem(key);sessionStorage.setItem(key,JSON.stringify(a.id));if(remember)write(key,a.id);}catch{}}
function login(email,password,remember){const a=accounts.find(u=>u.email.toLowerCase()===email.trim().toLowerCase()&&u.password===password);if(!a)return false;session(a,remember);notify('Login successful. Welcome back, '+a.name.split(' ')[0]+'!');return true;}
function emailExists(email){return accounts.some(u=>u.email.toLowerCase()===email.trim().toLowerCase());}
function signup(v){if(emailExists(v.email))return false;const a={id:'demo-'+Date.now(),name:v.name.trim(),email:v.email.trim().toLowerCase(),phone:v.phone,city:v.city,password:v.password,addresses:[]};setAccounts(old=>[...old,a]);session(a);notify('Account created successfully. Welcome to '+siteInfo.businessName+'!');return true;}
function updateProfile(changes){if(!user)return false;if(changes.email&&accounts.some(a=>a.id!==id&&a.email.toLowerCase()===changes.email.trim().toLowerCase()))return false;setAccounts(old=>old.map(a=>a.id===id?{...a,...changes}:a));return true;}
function changePassword(old,next){if(account?.password!==old)return false;updateProfile({password:next});return true;}
function resetPassword(email,next){if(!emailExists(email))return false;setAccounts(old=>old.map(a=>a.email.toLowerCase()===email.trim().toLowerCase()?{...a,password:next}:a));notify("Password reset successfully");return true;}
function logout(){setId(null);try{localStorage.removeItem(key);sessionStorage.removeItem(key);}catch{}notify('You have been logged out');}
return <AuthContext.Provider value={{user,login,signup,emailExists,logout,updateProfile,changePassword,resetPassword,notify}}>{children}<div className="auth-toast-region" role="status" aria-live="polite">{notice&&<div className="cart-toast">✓ {notice}</div>}</div></AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
