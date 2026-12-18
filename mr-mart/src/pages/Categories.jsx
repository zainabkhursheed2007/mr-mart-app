import PageShell from '../components/PageShell';
import CategoryCard from '../components/CategoryCard';
import {categories} from '../data/categories';
export default function Categories(){
 return <PageShell title="Categories" description="Explore everyday essentials by category. Choose a category to start shopping."><div className="category-grid">{categories.map(category=><CategoryCard key={category.id} category={category} headingLevel={2}/>)}</div></PageShell>;
}
