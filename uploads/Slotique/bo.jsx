/* global React */
// Bo — Slotique's mascot. Flat geometric baby sloth.
// Style rules from spec:
//   - 2–3 colors max per pose; flat shapes; no fur texture or realistic shading
//   - Eyes always open & bright; alert, curious, slightly cheeky — never sleepy
//   - Large round head, small body, three visible toes
//   - Readable at 32px
//   - 10 poses: wave, thumbs-up, scissors, polish, stone, binoculars, clipboard, shrug, confetti, dj
//
// Usage: <Bo pose="wave" size={120} />
// All poses share the same body+face primitive; accessories swap per pose.

const BO_COLORS = {
  body:   '#E8C29B',   // cream-tan fur
  mark:   '#8B6F4E',   // darker brown — eye-mask, claws, outline accents
  face:   '#FFF1DC',   // pale muzzle / belly highlight
  ink:    '#0A0A0A',
  white:  '#FFFFFF',
  electric: '#FF5A1F',
  violet: '#6C4BFF',
  lime:   '#C6F432',
};

// === Core face — used by every pose ===
// Returns SVG fragments. Eye state: 'open' (default), 'wink-r', 'shades'.
function BoFace({ eyes = 'open', mouth = 'smile', cheeks = true }) {
  const C = BO_COLORS;
  return (
    <g>
      {/* dark "mask" / eye band — sloth's distinctive face marking */}
      <path
        d="M 64 88
           Q 64 76 78 74
           L 122 74
           Q 136 76 136 88
           Q 136 102 128 106
           L 72 106
           Q 64 102 64 88 Z"
        fill={C.mark}
      />
      {/* pale muzzle (face center) */}
      <ellipse cx="100" cy="116" rx="22" ry="16" fill={C.face} />
      {/* eyes — always bright + open, with white sparkle */}
      {eyes === 'open' && (
        <g>
          <circle cx="84" cy="90" r="7.5" fill={C.ink} />
          <circle cx="116" cy="90" r="7.5" fill={C.ink} />
          <circle cx="86" cy="87" r="2.4" fill={C.white} />
          <circle cx="118" cy="87" r="2.4" fill={C.white} />
        </g>
      )}
      {eyes === 'wink-r' && (
        <g>
          <circle cx="84" cy="90" r="7.5" fill={C.ink} />
          <circle cx="86" cy="87" r="2.4" fill={C.white} />
          {/* wink as upward arc */}
          <path d="M 109 91 Q 116 86 123 91" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {eyes === 'shades' && (
        <g>
          {/* DJ shades — black bar */}
          <rect x="74" y="84" width="52" height="14" rx="4" fill={C.ink} />
          <rect x="78" y="86" width="20" height="8" rx="2" fill="#3A3A40" />
          <rect x="102" y="86" width="20" height="8" rx="2" fill="#3A3A40" />
          {/* tiny shine */}
          <rect x="80" y="87" width="6" height="2" rx="1" fill={C.white} opacity=".7" />
          <rect x="104" y="87" width="6" height="2" rx="1" fill={C.white} opacity=".7" />
        </g>
      )}
      {/* tiny nose */}
      <ellipse cx="100" cy="108" rx="3" ry="2" fill={C.ink} />
      {/* mouth */}
      {mouth === 'smile' && (
        <path d="M 94 119 Q 100 124 106 119" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
      )}
      {mouth === 'open' && (
        <ellipse cx="100" cy="121" rx="5" ry="4" fill={C.ink} />
      )}
      {mouth === 'tongue' && (
        <g>
          <path d="M 92 119 Q 100 127 108 119" fill={C.ink} />
          <ellipse cx="103" cy="124" rx="3" ry="2" fill={C.electric} />
        </g>
      )}
      {/* cheeks — soft warmth */}
      {cheeks && (
        <g opacity=".55">
          <circle cx="74" cy="106" r="5" fill={C.electric} />
          <circle cx="126" cy="106" r="5" fill={C.electric} />
        </g>
      )}
    </g>
  );
}

// Body shape — round head + small body; reused by every pose.
function BoBody({ children }) {
  const C = BO_COLORS;
  return (
    <g>
      {/* small body */}
      <ellipse cx="100" cy="160" rx="32" ry="24" fill={C.body} />
      {/* belly highlight */}
      <ellipse cx="100" cy="164" rx="20" ry="14" fill={C.face} />
      {/* head — large round */}
      <circle cx="100" cy="100" r="48" fill={C.body} />
      {/* darker side tufts */}
      <path d="M 56 92 Q 50 100 56 114 Q 64 110 64 100 Z" fill={C.mark} opacity=".6" />
      <path d="M 144 92 Q 150 100 144 114 Q 136 110 136 100 Z" fill={C.mark} opacity=".6" />
      {children /* face + accessories drawn on top */}
    </g>
  );
}

// 3-toe claw "hand" — small bundle of 3 hooks. Used as Bo's hands.
function Claw({ x, y, rot = 0, scale = 1, color }) {
  const C = BO_COLORS;
  const fill = color || C.mark;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="9" ry="7" fill={C.body} />
      <path d="M -5 2 Q -7 8 -3 9 Q -1 5 -3 2 Z" fill={fill} />
      <path d="M  0 3 Q  0 10  4 9 Q  3 5  2 2 Z" fill={fill} />
      <path d="M  5 2 Q  9 7  6 10 Q  3 6  3 2 Z" fill={fill} />
    </g>
  );
}

// Foot with 3 toes (visible at base of body)
function Foot({ x, y }) {
  const C = BO_COLORS;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="11" ry="6" fill={C.body} />
      <path d="M -7 -2 Q -8 -6 -5 -7 Q -3 -4 -4 -1 Z" fill={C.mark} />
      <path d="M -1 -3 Q -1 -8  2 -7 Q  2 -3  1 -1 Z" fill={C.mark} />
      <path d="M  5 -2 Q  8 -6  6 -8 Q  3 -5  4 -1 Z" fill={C.mark} />
    </g>
  );
}

// === POSE: wave ===
function PoseWave() {
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* left arm down/holding belly */}
      <Claw x="74" y="160" rot={20} />
      {/* right arm raised waving */}
      <g>
        <path d="M 128 148 Q 150 130 158 96" stroke={BO_COLORS.body} strokeWidth="14" strokeLinecap="round" fill="none" />
        <Claw x="158" y="92" rot={-20} scale={1.05} />
        {/* motion lines */}
        <path d="M 168 80 Q 174 84 178 78" stroke={BO_COLORS.electric} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 174 92 Q 182 92 184 88" stroke={BO_COLORS.electric} strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <BoBody><BoFace mouth="open" /></BoBody>
    </g>
  );
}

// === POSE: thumbs-up ===
function PoseThumbsUp() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* left arm tucked */}
      <Claw x="72" y="158" rot={10} />
      {/* right arm — raised thumbs up */}
      <path d="M 128 150 Q 144 138 146 116" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* fist */}
      <circle cx="146" cy="110" r="13" fill={C.body} />
      {/* thumb */}
      <rect x="142" y="86" width="9" height="20" rx="4.5" fill={C.body} />
      {/* nail accent */}
      <ellipse cx="146" cy="88" rx="3" ry="2" fill={C.mark} />
      <BoBody><BoFace mouth="smile" eyes="wink-r" /></BoBody>
      {/* lime sparkle */}
      <g transform="translate(160 96)">
        <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill={C.lime} />
      </g>
    </g>
  );
}

// === POSE: scissors (hair category) ===
function PoseScissors() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      <Claw x="72" y="158" rot={10} />
      {/* right arm holding scissors up-ish */}
      <path d="M 128 150 Q 138 132 144 110" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* scissors */}
      <g transform="translate(146 96) rotate(-20)">
        {/* blades */}
        <path d="M -2 0 L -16 -22" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M  2 0 L 16 -22" stroke={C.ink} strokeWidth="3.5" strokeLinecap="round" />
        {/* handles (rings) */}
        <circle cx="-6" cy="6" r="6" fill="none" stroke={C.electric} strokeWidth="3.5" />
        <circle cx="6" cy="6" r="6" fill="none" stroke={C.electric} strokeWidth="3.5" />
        {/* pivot */}
        <circle cx="0" cy="0" r="2.5" fill={C.ink} />
      </g>
      <BoBody><BoFace mouth="smile" /></BoBody>
    </g>
  );
}

// === POSE: nail polish ===
function PosePolish() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      <Claw x="72" y="158" rot={10} />
      <path d="M 128 150 Q 144 138 150 118" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* polish bottle */}
      <g transform="translate(150 100)">
        <rect x="-8" y="-2" width="16" height="20" rx="3" fill={C.electric} />
        <rect x="-5" y="-10" width="10" height="10" rx="1.5" fill={C.ink} />
        <rect x="-3" y="-16" width="6" height="8" rx="1" fill={C.ink} />
        {/* shine */}
        <rect x="-5" y="2" width="3" height="12" rx="1.5" fill={C.white} opacity=".5" />
      </g>
      <BoBody><BoFace mouth="smile" eyes="wink-r" /></BoBody>
    </g>
  );
}

// === POSE: spa stone (massage / spa) ===
function PoseStone() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* both hands forward holding stone */}
      <g>
        <path d="M 78 158 Q 86 170 100 172" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M 122 158 Q 114 170 100 172" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      </g>
      {/* stone — smooth dark pebble */}
      <ellipse cx="100" cy="172" rx="20" ry="11" fill={C.ink} />
      <ellipse cx="94" cy="168" rx="6" ry="2" fill={C.white} opacity=".4" />
      {/* steam wisps */}
      <g stroke={C.violet} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7">
        <path d="M 88 152 Q 84 146 88 140" />
        <path d="M 100 150 Q 96 144 100 138" />
        <path d="M 112 152 Q 116 146 112 140" />
      </g>
      <BoBody><BoFace mouth="smile" /></BoBody>
    </g>
  );
}

// === POSE: binoculars (empty search) ===
function PoseBinoculars() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* arms holding binoculars to face */}
      <path d="M 70 158 Q 76 130 76 100" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 130 158 Q 124 130 124 100" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <BoBody>
        {/* pale muzzle still visible below */}
        <ellipse cx="100" cy="116" rx="22" ry="16" fill={C.face} />
        <ellipse cx="100" cy="108" rx="3" ry="2" fill={C.ink} />
        <path d="M 94 119 Q 100 124 106 119" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
        {/* binoculars covering eyes */}
        <g>
          <rect x="64" y="78" width="72" height="26" rx="6" fill={C.ink} />
          <circle cx="80" cy="91" r="11" fill={C.violet} />
          <circle cx="120" cy="91" r="11" fill={C.violet} />
          <circle cx="80" cy="91" r="6" fill={C.white} />
          <circle cx="120" cy="91" r="6" fill={C.white} />
          <circle cx="82" cy="89" r="2" fill={C.violet} />
          <circle cx="122" cy="89" r="2" fill={C.violet} />
          {/* connector */}
          <rect x="96" y="86" width="8" height="10" rx="2" fill={C.electric} />
        </g>
        {/* cheeks */}
        <g opacity=".55">
          <circle cx="62" cy="112" r="5" fill={C.electric} />
          <circle cx="138" cy="112" r="5" fill={C.electric} />
        </g>
      </BoBody>
    </g>
  );
}

// === POSE: clipboard (empty calendar) ===
function PoseClipboard() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      <Claw x="74" y="170" rot={30} />
      <Claw x="126" y="170" rot={-30} />
      {/* clipboard held in front */}
      <g transform="translate(100 168)">
        <rect x="-22" y="-22" width="44" height="50" rx="3" fill={C.surface || '#fff'} stroke={C.ink} strokeWidth="2" />
        {/* clip */}
        <rect x="-8" y="-26" width="16" height="8" rx="2" fill={C.ink} />
        {/* lines */}
        <rect x="-16" y="-12" width="28" height="3" rx="1.5" fill={C.fog || '#EFEFEC'} />
        <rect x="-16" y="-4" width="22" height="3" rx="1.5" fill={C.fog || '#EFEFEC'} />
        <rect x="-16" y="4" width="26" height="3" rx="1.5" fill={C.fog || '#EFEFEC'} />
        {/* checkmark */}
        <path d="M -14 16 L -10 20 L -2 12" stroke={C.electric} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <BoBody><BoFace mouth="smile" /></BoBody>
    </g>
  );
}

// === POSE: shrug (error / 404) ===
function PoseShrug() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* both arms up & out, palms up */}
      <path d="M 76 154 Q 60 134 56 110" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 124 154 Q 140 134 144 110" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <Claw x="56" y="106" rot={140} scale={1.05} />
      <Claw x="144" y="106" rot={-140} scale={1.05} />
      <BoBody><BoFace mouth="smile" /></BoBody>
      {/* question marks floating */}
      <text x="44" y="60" fill={C.violet} fontFamily="Geist, Inter, sans-serif" fontWeight="700" fontSize="22">?</text>
      <text x="160" y="68" fill={C.electric} fontFamily="Geist, Inter, sans-serif" fontWeight="700" fontSize="18">?</text>
    </g>
  );
}

// === POSE: confetti (milestone) ===
function PoseConfetti() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* both arms up celebrating */}
      <path d="M 78 152 Q 64 130 60 96" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 122 152 Q 136 130 140 96" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <Claw x="60" y="92" rot={170} scale={1.1} />
      <Claw x="140" y="92" rot={-170} scale={1.1} />
      <BoBody><BoFace mouth="open" /></BoBody>
      {/* confetti pieces */}
      <g>
        <rect x="30" y="40" width="8" height="3" fill={C.electric} transform="rotate(20 34 41)" />
        <rect x="50" y="20" width="6" height="3" fill={C.violet} transform="rotate(-30 53 21)" />
        <rect x="80" y="14" width="8" height="3" fill={C.lime} transform="rotate(45 84 15)" />
        <rect x="110" y="20" width="6" height="3" fill={C.electric} transform="rotate(-15 113 21)" />
        <rect x="140" y="32" width="8" height="3" fill={C.violet} transform="rotate(60 144 33)" />
        <rect x="166" y="50" width="6" height="3" fill={C.lime} transform="rotate(-40 169 51)" />
        <circle cx="42" cy="62" r="2.5" fill={C.violet} />
        <circle cx="158" cy="78" r="2.5" fill={C.electric} />
        <circle cx="96" cy="32" r="2.5" fill={C.lime} />
      </g>
    </g>
  );
}

// === POSE: DJ headphones ===
function PoseDJ() {
  const C = BO_COLORS;
  return (
    <g>
      <Foot x="86" y="184" />
      <Foot x="114" y="184" />
      {/* one arm up "spinning" */}
      <path d="M 124 152 Q 142 130 144 100" stroke={C.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <Claw x="144" y="96" rot={-30} />
      <Claw x="74" y="160" rot={20} />
      <BoBody>
        {/* face with shades */}
        <BoFace eyes="shades" mouth="smile" />
        {/* headphones — band over head, cups on sides */}
        <path d="M 56 80 Q 100 40 144 80" stroke={C.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="46" y="76" width="18" height="26" rx="6" fill={C.electric} />
        <rect x="136" y="76" width="18" height="26" rx="6" fill={C.electric} />
        <circle cx="55" cy="89" r="5" fill={C.ink} />
        <circle cx="145" cy="89" r="5" fill={C.ink} />
      </BoBody>
      {/* music notes */}
      <g fill={C.violet}>
        <circle cx="36" cy="58" r="4" />
        <rect x="38" y="40" width="2.5" height="20" />
        <path d="M 40 40 Q 48 42 48 50 L 40 48 Z" />
      </g>
      <g fill={C.electric}>
        <circle cx="170" cy="46" r="4" />
        <rect x="172" y="28" width="2.5" height="20" />
      </g>
    </g>
  );
}

const POSES = {
  wave: PoseWave,
  'thumbs-up': PoseThumbsUp,
  scissors: PoseScissors,
  polish: PosePolish,
  stone: PoseStone,
  binoculars: PoseBinoculars,
  clipboard: PoseClipboard,
  shrug: PoseShrug,
  confetti: PoseConfetti,
  dj: PoseDJ,
};

function Bo({ pose = 'wave', size = 120, animate = false, className = '', style = {} }) {
  const Pose = POSES[pose] || POSES.wave;
  const animClass = animate ? 'bo-bounce' : '';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animClass} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <Pose />
    </svg>
  );
}

// Bo silhouette (for app icon) — minimal, single color
function BoSilhouette({ size = 80, color = '#FF5A1F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill={color}>
        {/* body */}
        <ellipse cx="100" cy="158" rx="30" ry="22" />
        {/* head */}
        <circle cx="100" cy="100" r="46" />
        {/* arms */}
        <path d="M 60 150 Q 50 130 56 110" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M 140 150 Q 150 130 144 110" stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
        {/* feet */}
        <ellipse cx="86" cy="184" rx="11" ry="6" />
        <ellipse cx="114" cy="184" rx="11" ry="6" />
      </g>
      {/* face cutouts (negative space) */}
      <g fill="#0A0A0A">
        <ellipse cx="84" cy="92" rx="6" ry="6" />
        <ellipse cx="116" cy="92" rx="6" ry="6" />
      </g>
    </svg>
  );
}

// CSS keyframe for animated bounce — added once via <style>
const BO_STYLE = `
@keyframes bo-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.bo-bounce { animation: bo-bounce 800ms var(--ease-std, ease-in-out) infinite; transform-origin: center bottom; }
@media (prefers-reduced-motion: reduce) {
  .bo-bounce { animation: none; }
}
`;

// expose to other Babel scripts
Object.assign(window, { Bo, BoSilhouette, BO_COLORS, BO_STYLE });
