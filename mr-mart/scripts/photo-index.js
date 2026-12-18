import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { products } from '../src/data/products.js';
export function scanPhotos() {
 const ids = new Set(products.map(p=>p.id));
 const folder = fileURLToPath(new URL('../public/images/products/', import.meta.url));
 const photos = {}, invalid = [], duplicates = [];
 let files=[]; try { files=readdirSync(folder,{withFileTypes:true}); } catch(e) { if(e.code!=='ENOENT') throw e; }
 for(const f of files.sort((a,b)=>a.name.localeCompare(b.name))) {
  const m=f.name.match(/^(\d+)-.+\.jpe?g$/i), id=m?Number(m[1]):NaN;
  if(!f.isFile() || !ids.has(id)) {invalid.push(f.name);continue;}
  if(photos[id]) {duplicates.push(f.name);continue;}
  photos[id]=f.name;
 }
 return {photos,invalid,duplicates,missing:products.filter(p=>!photos[p.id])};
}
