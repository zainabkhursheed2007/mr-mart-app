import {useState} from 'react';
import photos from 'virtual:product-photos';
function ImageContent({product}) {
 const [photoFailed,setPhotoFailed]=useState(false),[fallbackFailed,setFallbackFailed]=useState(false);
 const file=photos[Number(product.id)];
 const photo=file&&!photoFailed;
 const fallback=product.image||'🛒';
 const imageUrl=/^(?:https?:|file:|data:|\/)/.test(fallback);
 const src=photo?`${import.meta.env.BASE_URL}images/products/${encodeURIComponent(file)}`:imageUrl&&!fallbackFailed?fallback:null;
 return <span className="product-image">{src?<img key={src} src={src} alt={product.name} loading="lazy" decoding="async" width="600" height="600" className={photo?'product-photo':'product-fallback'} onError={()=>photo?setPhotoFailed(true):setFallbackFailed(true)}/>:<span className="product-emoji" role="img" aria-label={product.name}>{imageUrl?'🛒':fallback}</span>}</span>;
}
export default function ProductImage({product}) {return <ImageContent key={product.id} product={product}/>;}
