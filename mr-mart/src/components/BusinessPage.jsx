import {Link} from 'react-router-dom';
import {siteInfo} from '../data/siteInfo';

export default function BusinessPage({title,description,children,updated=false}){
  return <article className="panel business-page">
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">{title}</span>
    </nav>
    <header className="business-heading">
      <h1>{title}</h1>
      {description&&<p>{description}</p>}
      {updated&&<p className="policy-updated">Last updated: {siteInfo.lastUpdated}</p>}
    </header>
    {children}
  </article>;
}

export function SupportEmail(){
  return <a href={'mailto:'+siteInfo.supportEmail}>{siteInfo.supportEmail}</a>;
}

export function ContactDetails({children}){
  return <div className="business-contact-details">
    <p><strong>Email:</strong> <SupportEmail/></p>
    <p><strong>Support hours:</strong> {siteInfo.supportHours}</p>
    {children}
  </div>;
}

export function PolicyContents({sections}){
  return <nav className="policy-contents" aria-label="Table of contents">
    <h2>Contents</h2>
    <ol>{sections.map(({id,title})=><li key={id}><a href={'#'+id}>{title}</a></li>)}</ol>
  </nav>;
}

export function PolicySections({sections}){
  return sections.map(({id,title,body})=><section className="business-section" key={id} aria-labelledby={id}>
    <h2 id={id}>{title}</h2>{body}
  </section>);
}
