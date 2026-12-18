import {siteInfo} from '../data/siteInfo';
import { Link } from 'react-router-dom';

// Original vector artwork; mirrored curls keep the silhouette symmetrical.
export default function Logo({ size = 'tiny', className = '' }) {
  const variant = ['tiny', 'medium', 'big'].includes(size) ? size : 'tiny';
  return (
    <Link to="/" aria-label={siteInfo.businessName+" home"} className={`logo logo--${variant} ${className}`.trim()}>
      <span className="logo-wordmark">{siteInfo.businessName}</span>
      <svg className="logo-mustache" viewBox="0 0 120 42" aria-hidden="true" focusable="false">
        <g fill="currentColor">
          <path d="M60 21 C49 6 36 8 24 18 C15 26 5 23 8 13 C0 18 1 30 10 34 C25 42 45 37 60 27 Z" />
          <path d="M60 21 C49 6 36 8 24 18 C15 26 5 23 8 13 C0 18 1 30 10 34 C25 42 45 37 60 27 Z" transform="translate(120 0) scale(-1 1)" />
        </g>
      </svg>
    </Link>
  );
}
