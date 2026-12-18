import {Link} from 'react-router-dom';
import {products} from '../data/products';

export default function CategoryCard({category,headingLevel=3}){
 const Heading=headingLevel===2?'h2':'h3';
 const count=products.filter(product=>product.category===category.name).length;
 return <Link id={category.id} className="category-card" to={'/search?'+new URLSearchParams({category:category.name})}>
   <span className="category-symbol" aria-hidden="true">{category.icon}</span>
   <div className="category-content">
     <Heading className="category-name">{category.name}</Heading>
     <p className="category-description">{category.description}</p>
     <div className="category-meta">
       <span className="category-count">{count} {count===1?'product':'products'}</span>
       <span className="category-shop">Shop now <span aria-hidden="true">→</span></span>
     </div>
   </div>
 </Link>;
}
