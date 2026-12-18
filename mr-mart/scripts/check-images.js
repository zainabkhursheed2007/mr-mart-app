import { scanPhotos } from './photo-index.js';
import { products } from '../src/data/products.js';
const {photos,invalid,duplicates,missing}=scanPhotos();
console.log(`Photos: ${Object.keys(photos).length}/${products.length}`);
for(const p of products) if(photos[p.id]) console.log(`OK ${p.id} ${p.name}: ${photos[p.id]}`);
console.log('\nMissing:',missing.length); for(const p of missing) console.log(`${p.id} ${p.name}`);
console.log('\nInvalid files:',invalid.length); for(const f of invalid) console.log(f);
console.log('\nDuplicate IDs:',duplicates.length); for(const f of duplicates) console.log(f);
