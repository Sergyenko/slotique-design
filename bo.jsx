/* global React */
// Bo — Slotique's mascot. Photographic illustration sprites in /assets/bo/.
// Usage: <Bo pose="wave" size={120} animate />
// Pages in subfolders should set window.BO_ASSET_BASE = '../assets/bo/' before mount.

const BO_COLORS = {
  body:   '#C9A079',
  mark:   '#6B4A2E',
  face:   '#F6E2C8',
  ink:    '#0A0A0A',
  white:  '#FFFFFF',
  electric: '#FF5A1F',
  violet: '#6C4BFF',
  lime:   '#C6F432',
  towel:  '#F4B7B7',
};

// Map legacy pose names → file names in assets/bo/
const POSE_ALIASES = {
  'wave': 'wave',
  'thumbs-up': 'thumbs',
  'thumbs': 'thumbs',
  'scissors': 'scissors',
  'polish': 'polish',
  'stone': 'stone',
  'cucumber': 'stone',
  'binoculars': 'search',
  'search': 'search',
  'clipboard': 'empty',
  'empty': 'empty',
  'shrug': 'shrug',
  'confetti': 'confetti',
  'dj': 'dj',
};

function Bo({ pose = 'wave', size = 120, animate = false, className = '', style = {} }) {
  const file = POSE_ALIASES[pose] || 'wave';
  const base = (typeof window !== 'undefined' && window.BO_ASSET_BASE) || 'assets/bo/';
  const animClass = animate ? 'bo-bounce' : '';
  return (
    <img
      src={`${base}${file}.png`}
      width={size}
      height={size}
      className={`${animClass} ${className}`.trim()}
      style={{ display: 'inline-block', objectFit: 'contain', ...style }}
      alt={`Bo — ${pose}`}
      draggable={false}
    />
  );
}

// Bo silhouette (for app icon) — minimal, single color, inline SVG.
function BoSilhouette({ size = 80, color = '#FF5A1F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill={color}>
        <ellipse cx="100" cy="158" rx="30" ry="22" />
        <circle cx="100" cy="100" r="46" />
        <path d="M 60 150 Q 50 130 56 110" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M 140 150 Q 150 130 144 110" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
        <ellipse cx="86" cy="184" rx="11" ry="6" />
        <ellipse cx="114" cy="184" rx="11" ry="6" />
      </g>
      <g fill="#0A0A0A">
        <ellipse cx="84" cy="92" rx="6" ry="6" />
        <ellipse cx="116" cy="92" rx="6" ry="6" />
      </g>
    </svg>
  );
}

// Bounce keyframe used by animate prop
const BO_STYLE = `
@keyframes bo-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.bo-bounce { animation: bo-bounce 1600ms var(--ease-std, ease-in-out) infinite; transform-origin: center bottom; }
@media (prefers-reduced-motion: reduce) {
  .bo-bounce { animation: none; }
}
`;

Object.assign(window, { Bo, BoSilhouette, BO_COLORS, BO_STYLE });
