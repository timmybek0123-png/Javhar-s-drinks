import { useState } from 'react';
import type { ProductItem } from '../types';

function BottleSilhouetteIllustration({ product }: { product: ProductItem }) {
  const accent = product.accentHex;
  const initials = product.brand
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div
      className="w-full h-full flex items-center justify-center relative select-none"
      style={{
        background: `radial-gradient(circle at 50% 38%, #FFFFFF 0%, #ECEEF0 65%, #E0E3E5 100%)`,
      }}
    >
      <div className="flex flex-col items-center justify-center gap-2.5">
        {product.silhouette === 'cheese' ? (
          <svg viewBox="0 0 140 130" className="w-28 h-28 drop-shadow-sm" aria-hidden="true">
            <rect x="26" y="42" width="88" height="16" rx="8" fill={accent} />
            <rect x="22" y="60" width="96" height="16" rx="8" fill="#D99B38" />
            <rect x="30" y="78" width="80" height="16" rx="8" fill="#B87314" />
            <rect x="52" y="38" width="36" height="58" rx="4" fill="#FFFFFF" fillOpacity="0.93" stroke={accent} strokeWidth="1.5" />
            <text
              x="70"
              y="64"
              textAnchor="middle"
              fill="#041534"
              fontSize="11"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              {initials}
            </text>
            <text
              x="70"
              y="79"
              textAnchor="middle"
              fill="#45464E"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Ubuntu, sans-serif"
            >
              {product.volume}
            </text>
            <line x1="34" y1="47" x2="48" y2="47" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
            <line x1="92" y1="65" x2="110" y2="65" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : product.silhouette === 'chocolate' ? (
          <svg viewBox="0 0 140 136" className="w-28 h-28 drop-shadow-sm" aria-hidden="true">
            <rect x="26" y="18" width="88" height="100" rx="6" fill={accent} />
            <g fill="#FFFFFF" fillOpacity="0.1">
              <rect x="34" y="26" width="22" height="22" rx="2" />
              <rect x="59" y="26" width="22" height="22" rx="2" />
              <rect x="84" y="26" width="22" height="22" rx="2" />
              <rect x="34" y="51" width="22" height="22" rx="2" />
              <rect x="59" y="51" width="22" height="22" rx="2" />
              <rect x="84" y="51" width="22" height="22" rx="2" />
            </g>
            <rect x="26" y="54" width="88" height="64" rx="4" fill="#041534" />
            <rect x="31" y="59" width="78" height="54" rx="2" fill="none" stroke="#C88A2B" strokeWidth="1.2" />
            <text
              x="70"
              y="84"
              textAnchor="middle"
              fill="#FFB957"
              fontSize="12"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              {initials}
            </text>
            <text
              x="70"
              y="100"
              textAnchor="middle"
              fill="#D9E2FF"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Ubuntu, sans-serif"
            >
              {product.volume}
            </text>
          </svg>
        ) : product.silhouette === 'can' ? (
          <svg viewBox="0 0 120 156" className="w-24 h-32 drop-shadow-sm" aria-hidden="true">
            <rect x="34" y="18" width="52" height="120" rx="8" fill={accent} />
            <rect x="36" y="14" width="48" height="8" rx="3" fill="#C5C6CF" />
            <rect x="36" y="134" width="48" height="7" rx="3" fill="#9CA3AF" />
            <rect x="34" y="52" width="52" height="50" fill="#FFFFFF" fillOpacity="0.94" />
            <text
              x="60"
              y="76"
              textAnchor="middle"
              fill={accent}
              fontSize="14"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              {initials}
            </text>
            <text
              x="60"
              y="91"
              textAnchor="middle"
              fill="#45464E"
              fontSize="8"
              fontWeight="600"
              fontFamily="Ubuntu, sans-serif"
            >
              {product.volume}
            </text>
            <rect x="42" y="22" width="7" height="112" rx="3.5" fill="#FFFFFF" fillOpacity="0.18" />
          </svg>
        ) : product.silhouette === 'spirits' ? (
          <svg viewBox="0 0 120 160" className="w-24 h-32 drop-shadow-sm" aria-hidden="true">
            <rect x="49" y="12" width="22" height="24" rx="2" fill="#211300" />
            <rect x="46" y="8" width="28" height="8" rx="2" fill="#C88A2B" />
            <path
              d="M49 36 L34 62 L34 142 Q34 148 40 148 L80 148 Q86 148 86 142 L86 62 L71 36 Z"
              fill={accent}
            />
            <rect x="38" y="76" width="44" height="48" rx="2" fill="#F8F9FB" />
            <rect x="42" y="80" width="36" height="40" rx="1" fill="none" stroke="#C88A2B" strokeWidth="1" />
            <text
              x="60"
              y="99"
              textAnchor="middle"
              fill="#041534"
              fontSize="11"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              {initials}
            </text>
            <text
              x="60"
              y="112"
              textAnchor="middle"
              fill="#45464E"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="Ubuntu, sans-serif"
            >
              {product.volume}
            </text>
            <rect x="39" y="62" width="6" height="80" rx="3" fill="#FFFFFF" fillOpacity="0.16" />
          </svg>
        ) : (
          <svg viewBox="0 0 120 160" className="w-24 h-32 drop-shadow-sm" aria-hidden="true">
            <rect x="51" y="10" width="18" height="34" rx="2" fill={accent} />
            <rect x="49" y="8" width="22" height="7" rx="2" fill="#C88A2B" />
            <path
              d="M51 44 C51 56, 36 62, 36 78 L36 142 Q36 148 42 148 L78 148 Q84 148 84 142 L84 78 C84 62, 69 56, 69 44 Z"
              fill={accent}
            />
            <rect x="36" y="82" width="48" height="42" fill="#FFFFFF" fillOpacity="0.95" />
            <text
              x="60"
              y="102"
              textAnchor="middle"
              fill={accent}
              fontSize="12"
              fontWeight="800"
              fontFamily="Manrope, sans-serif"
            >
              {initials}
            </text>
            <text
              x="60"
              y="115"
              textAnchor="middle"
              fill="#45464E"
              fontSize="7.5"
              fontWeight="600"
              fontFamily="Ubuntu, sans-serif"
            >
              {product.volume}
            </text>
            <rect x="41" y="76" width="5" height="66" rx="2.5" fill="#FFFFFF" fillOpacity="0.2" />
          </svg>
        )}
      </div>
      <span className="absolute bottom-2.5 left-3 font-mono text-[11px] text-light-on-surface-variant/80 tracking-wide">
        {product.brand}
      </span>
    </div>
  );
}

export function ProductArtwork({ product }: { product: ProductItem }) {
  const [failed, setFailed] = useState(false);

  if (!product.image || failed) {
    return <BottleSilhouetteIllustration product={product} />;
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}
