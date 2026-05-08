/* global React */
// Bo v3 — mascot with painted claws as the signature.
// Same flat geometric language as bo.jsx; difference: every visible hand/claw
// is rendered with a polished nail (one of three brand accent colors).
// Loaded after bo.jsx — exposes BoV3 separately so old Bo still works.

const BO3 = {
  body:   '#E8C29B',
  mark:   '#8B6F4E',
  face:   '#FFF1DC',
  ink:    '#0A0A0A',
  white:  '#FFFFFF',
  electric: '#FF5A1F',
  violet: '#6C4BFF',
  lime:   '#C6F432',
};

// ── Painted claw: 3 hooked toes, one or all painted with `nail` color ──
// `paintAll` = paint all 3 nails (used for hero / nail-polish poses).
// On small sizes the painted portion still reads thanks to high contrast.
function ClawV3({ x, y, rot = 0, scale = 1, nail = BO3.electric, paintAll = false, idPrefix = 'c' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`} id={idPrefix}>
      <ellipse cx="0" cy="0" rx="9" ry="7" fill={BO3.body} />
      {/* claw 1 */}
      <path d="M -5 2 Q -7 8 -3 9 Q -1 5 -3 2 Z" fill={BO3.mark} />
      <path d="M -5.6 4 Q -7 8 -3 9 Q -2 6 -3.4 4 Z" fill={paintAll ? nail : BO3.mark} />
      {/* claw 2 — always painted (signature) */}
      <path d="M  0 3 Q  0 10  4 9 Q  3 5  2 2 Z" fill={BO3.mark} />
      <path d="M 0.4 5 Q  0.4 10  4 9 Q  3 6.5  2 5 Z" fill={nail} />
      <path d="M 1.4 6.5 Q 2 8 3 8" stroke={BO3.white} strokeWidth="0.5" fill="none" opacity="0.8" />
      {/* claw 3 */}
      <path d="M  5 2 Q  9 7  6 10 Q  3 6  3 2 Z" fill={BO3.mark} />
      <path d="M  5.4 4 Q  8.5 7  6 10 Q  4 7  4 4 Z" fill={paintAll ? nail : BO3.mark} />
    </g>
  );
}

// ── Reusable face / body identical to v1 (kept consistent) ──
function FaceV3({ eyes = 'open', mouth = 'smile' }) {
  const C = BO3;
  return (
    <g>
      <path d="M 64 88 Q 64 76 78 74 L 122 74 Q 136 76 136 88 Q 136 102 128 106 L 72 106 Q 64 102 64 88 Z" fill={C.mark} />
      <ellipse cx="100" cy="116" rx="22" ry="16" fill={C.face} />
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
          <path d="M 109 91 Q 116 86 123 91" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {eyes === 'shades' && (
        <g>
          <rect x="74" y="84" width="52" height="14" rx="4" fill={C.ink} />
          <rect x="78" y="86" width="20" height="8" rx="2" fill="#3A3A40" />
          <rect x="102" y="86" width="20" height="8" rx="2" fill="#3A3A40" />
        </g>
      )}
      <ellipse cx="100" cy="108" rx="3" ry="2" fill={C.ink} />
      {mouth === 'smile' && <path d="M 94 119 Q 100 124 106 119" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />}
      {mouth === 'open' && <ellipse cx="100" cy="121" rx="5" ry="4" fill={C.ink} />}
      <g opacity=".55">
        <circle cx="74" cy="106" r="5" fill={C.electric} />
        <circle cx="126" cy="106" r="5" fill={C.electric} />
      </g>
    </g>
  );
}

function BodyV3({ children }) {
  const C = BO3;
  return (
    <g>
      <ellipse cx="100" cy="160" rx="32" ry="24" fill={C.body} />
      <ellipse cx="100" cy="164" rx="20" ry="14" fill={C.face} />
      <circle cx="100" cy="100" r="48" fill={C.body} />
      <path d="M 56 92 Q 50 100 56 114 Q 64 110 64 100 Z" fill={C.mark} opacity=".6" />
      <path d="M 144 92 Q 150 100 144 114 Q 136 110 136 100 Z" fill={C.mark} opacity=".6" />
      {children}
    </g>
  );
}

function FootV3({ x, y, nail = BO3.electric }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0" rx="11" ry="6" fill={BO3.body} />
      <path d="M -7 -2 Q -8 -6 -5 -7 Q -3 -4 -4 -1 Z" fill={BO3.mark} />
      <path d="M -7 -3 Q -8 -6 -5 -7 Q -4 -5 -4.5 -3 Z" fill={nail} />
      <path d="M -1 -3 Q -1 -8  2 -7 Q  2 -3  1 -1 Z" fill={BO3.mark} />
      <path d="M -1 -4 Q -0.5 -7  2 -7 Q  2 -4  1 -3 Z" fill={nail} />
      <path d="M  5 -2 Q  8 -6  6 -8 Q  3 -5  4 -1 Z" fill={BO3.mark} />
      <path d="M  5 -3 Q  7.5 -6  6 -8 Q  4 -6  4.5 -3 Z" fill={nail} />
    </g>
  );
}

// ============== POSES (revised) ==============

function PoseWaveV3({ nail = BO3.electric }) {
  return (
    <g id="pose-wave">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <ClawV3 x={74} y={160} rot={20} nail={nail} idPrefix="left-hand" />
      <g id="wave-arm">
        <path d="M 128 148 Q 150 130 158 96" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
        {/* hero hand: palm forward, all 3 nails painted */}
        <ClawV3 x={158} y={92} rot={-20} scale={1.25} nail={nail} paintAll idPrefix="wave-hand" />
        <path d="M 168 80 Q 174 84 178 78" stroke={nail} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 174 92 Q 182 92 184 88" stroke={nail} strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <BodyV3><FaceV3 mouth="open" /></BodyV3>
    </g>
  );
}

function PoseThumbsV3({ nail = BO3.electric }) {
  return (
    <g id="pose-thumbs">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <ClawV3 x={72} y={158} rot={10} nail={nail} idPrefix="left-hand" />
      <path d="M 128 150 Q 144 138 146 116" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* fist */}
      <circle cx="146" cy="110" r="14" fill={BO3.body} />
      {/* thumb */}
      <rect x="141" y="80" width="11" height="24" rx="5.5" fill={BO3.body} />
      {/* painted nail close-up */}
      <ellipse cx="146.5" cy="82" rx="4.5" ry="3.5" fill={nail} stroke={BO3.mark} strokeWidth="0.8" />
      <path d="M 145 80 Q 147 79 148 80" stroke={BO3.white} strokeWidth="0.8" fill="none" opacity="0.7" />
      <BodyV3><FaceV3 mouth="smile" eyes="wink-r" /></BodyV3>
      <g transform="translate(160 96)">
        <path d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z" fill={BO3.lime} />
      </g>
    </g>
  );
}

function PoseScissorsV3({ nail = BO3.electric }) {
  return (
    <g id="pose-scissors">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <ClawV3 x={72} y={158} rot={10} nail={nail} idPrefix="left-hand" />
      <path d="M 128 150 Q 138 132 144 110" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* hand holding scissors */}
      <ClawV3 x={144} y={104} rot={-90} scale={1.05} nail={nail} idPrefix="right-hand" />
      <g transform="translate(150 86) rotate(-10)">
        <path d="M -2 0 L -16 -22" stroke={BO3.ink} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M  2 0 L 16 -22" stroke={BO3.ink} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="-6" cy="6" r="6" fill="none" stroke={nail} strokeWidth="3.5" />
        <circle cx="6" cy="6" r="6" fill="none" stroke={nail} strokeWidth="3.5" />
        <circle cx="0" cy="0" r="2.5" fill={BO3.ink} />
      </g>
      <BodyV3><FaceV3 mouth="smile" /></BodyV3>
    </g>
  );
}

// HERO POSE — must work as app icon + nails-category illustration
function PosePolishV3({ nail = BO3.electric }) {
  return (
    <g id="pose-polish">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      {/* Left hand presented forward — fully painted (manicure showcase) */}
      <path d="M 72 154 Q 60 144 58 128" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ClawV3 x={56} y={124} rot={140} scale={1.4} nail={nail} paintAll idPrefix="manicure-hand" />
      {/* Right hand holding the polish bottle */}
      <path d="M 128 150 Q 144 138 150 118" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ClawV3 x={146} y={114} rot={-30} scale={0.95} nail={nail} idPrefix="bottle-hand" />
      <g transform="translate(150 100)" id="polish-bottle">
        <rect x="-9" y="-2" width="18" height="22" rx="3" fill={nail} />
        <rect x="-6" y="-12" width="12" height="11" rx="1.5" fill={BO3.ink} />
        <rect x="-3" y="-18" width="6" height="9" rx="1" fill={BO3.ink} />
        <rect x="-6" y="2" width="3" height="14" rx="1.5" fill={BO3.white} opacity=".5" />
        {/* drip */}
        <circle cx="14" cy="10" r="2.4" fill={nail} />
      </g>
      <BodyV3><FaceV3 mouth="smile" eyes="wink-r" /></BodyV3>
    </g>
  );
}

function PoseStoneV3({ nail = BO3.electric }) {
  return (
    <g id="pose-stone">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <path d="M 78 158 Q 86 170 100 172" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 122 158 Q 114 170 100 172" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* tiny painted nails poking forward from each hand around the stone */}
      <ClawV3 x={86} y={172} rot={-50} scale={0.7} nail={nail} idPrefix="left-hand" />
      <ClawV3 x={114} y={172} rot={50} scale={0.7} nail={nail} idPrefix="right-hand" />
      <ellipse cx="100" cy="172" rx="20" ry="11" fill={BO3.ink} />
      <ellipse cx="94" cy="168" rx="6" ry="2" fill={BO3.white} opacity=".4" />
      <g stroke={BO3.violet} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7">
        <path d="M 88 152 Q 84 146 88 140" />
        <path d="M 100 150 Q 96 144 100 138" />
        <path d="M 112 152 Q 116 146 112 140" />
      </g>
      <BodyV3><FaceV3 mouth="smile" /></BodyV3>
    </g>
  );
}

function PoseBinocV3({ nail = BO3.electric }) {
  return (
    <g id="pose-binoc">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <path d="M 70 158 Q 76 130 76 100" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 130 158 Q 124 130 124 100" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* hands gripping binoculars — nails visible on top edge */}
      <ClawV3 x={68} y={94} rot={90} scale={0.85} nail={nail} idPrefix="left-hand" />
      <ClawV3 x={132} y={94} rot={-90} scale={0.85} nail={nail} idPrefix="right-hand" />
      <BodyV3>
        <ellipse cx="100" cy="116" rx="22" ry="16" fill={BO3.face} />
        <ellipse cx="100" cy="108" rx="3" ry="2" fill={BO3.ink} />
        <path d="M 94 119 Q 100 124 106 119" fill="none" stroke={BO3.ink} strokeWidth="2.4" strokeLinecap="round" />
        <g>
          <rect x="64" y="78" width="72" height="26" rx="6" fill={BO3.ink} />
          <circle cx="80" cy="91" r="11" fill={BO3.violet} />
          <circle cx="120" cy="91" r="11" fill={BO3.violet} />
          <circle cx="80" cy="91" r="6" fill={BO3.white} />
          <circle cx="120" cy="91" r="6" fill={BO3.white} />
          <rect x="96" y="86" width="8" height="10" rx="2" fill={nail} />
        </g>
      </BodyV3>
    </g>
  );
}

function PoseClipV3({ nail = BO3.electric }) {
  return (
    <g id="pose-clipboard">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <ClawV3 x={74} y={170} rot={30} scale={1.05} nail={nail} idPrefix="left-hand" />
      <ClawV3 x={126} y={170} rot={-30} scale={1.05} nail={nail} idPrefix="right-hand" />
      <g transform="translate(100 168)" id="clipboard">
        <rect x="-22" y="-22" width="44" height="50" rx="3" fill="#fff" stroke={BO3.ink} strokeWidth="2" />
        <rect x="-8" y="-26" width="16" height="8" rx="2" fill={BO3.ink} />
        <rect x="-16" y="-12" width="28" height="3" rx="1.5" fill="#EFEFEC" />
        <rect x="-16" y="-4" width="22" height="3" rx="1.5" fill="#EFEFEC" />
        <rect x="-16" y="4" width="26" height="3" rx="1.5" fill="#EFEFEC" />
        <path d="M -14 16 L -10 20 L -2 12" stroke={nail} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <BodyV3><FaceV3 mouth="smile" /></BodyV3>
    </g>
  );
}

function PoseShrugV3({ nail = BO3.electric }) {
  return (
    <g id="pose-shrug">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <path d="M 76 154 Q 60 134 56 110" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 124 154 Q 140 134 144 110" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* both palms up — fully painted (very visible) */}
      <ClawV3 x={56} y={106} rot={140} scale={1.2} nail={nail} paintAll idPrefix="left-hand" />
      <ClawV3 x={144} y={106} rot={-140} scale={1.2} nail={nail} paintAll idPrefix="right-hand" />
      <BodyV3><FaceV3 mouth="smile" /></BodyV3>
      <text x="44" y="60" fill={BO3.violet} fontFamily="Geist, Inter, sans-serif" fontWeight="700" fontSize="22">?</text>
      <text x="160" y="68" fill={nail} fontFamily="Geist, Inter, sans-serif" fontWeight="700" fontSize="18">?</text>
    </g>
  );
}

function PoseConfettiV3({ nail = BO3.electric }) {
  return (
    <g id="pose-confetti">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <path d="M 78 152 Q 64 130 60 96" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M 122 152 Q 136 130 140 96" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ClawV3 x={60} y={92} rot={170} scale={1.25} nail={nail} paintAll idPrefix="left-hand" />
      <ClawV3 x={140} y={92} rot={-170} scale={1.25} nail={nail} paintAll idPrefix="right-hand" />
      <BodyV3><FaceV3 mouth="open" /></BodyV3>
      <g>
        <rect x="30" y="40" width="8" height="3" fill={nail} transform="rotate(20 34 41)" />
        <rect x="50" y="20" width="6" height="3" fill={BO3.violet} transform="rotate(-30 53 21)" />
        <rect x="80" y="14" width="8" height="3" fill={BO3.lime} transform="rotate(45 84 15)" />
        <rect x="110" y="20" width="6" height="3" fill={nail} transform="rotate(-15 113 21)" />
        <rect x="140" y="32" width="8" height="3" fill={BO3.violet} transform="rotate(60 144 33)" />
        <rect x="166" y="50" width="6" height="3" fill={BO3.lime} transform="rotate(-40 169 51)" />
        <circle cx="42" cy="62" r="2.5" fill={BO3.violet} />
        <circle cx="158" cy="78" r="2.5" fill={nail} />
        <circle cx="96" cy="32" r="2.5" fill={BO3.lime} />
      </g>
    </g>
  );
}

function PoseDJV3({ nail = BO3.electric }) {
  return (
    <g id="pose-dj">
      <FootV3 x={86} y={184} nail={nail} />
      <FootV3 x={114} y={184} nail={nail} />
      <path d="M 124 152 Q 142 130 144 100" stroke={BO3.body} strokeWidth="14" strokeLinecap="round" fill="none" />
      <ClawV3 x={144} y={96} rot={-30} scale={1.15} nail={nail} paintAll idPrefix="dj-hand" />
      <ClawV3 x={74} y={160} rot={20} nail={nail} idPrefix="left-hand" />
      <BodyV3>
        <FaceV3 eyes="shades" mouth="smile" />
        <path d="M 56 80 Q 100 40 144 80" stroke={BO3.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="46" y="76" width="18" height="26" rx="6" fill={nail} />
        <rect x="136" y="76" width="18" height="26" rx="6" fill={nail} />
        <circle cx="55" cy="89" r="5" fill={BO3.ink} />
        <circle cx="145" cy="89" r="5" fill={BO3.ink} />
      </BodyV3>
      <g fill={BO3.violet}>
        <circle cx="36" cy="58" r="4" />
        <rect x="38" y="40" width="2.5" height="20" />
      </g>
      <g fill={nail}>
        <circle cx="170" cy="46" r="4" />
        <rect x="172" y="28" width="2.5" height="20" />
      </g>
    </g>
  );
}

const POSES_V3 = {
  wave: PoseWaveV3,
  'thumbs-up': PoseThumbsV3,
  scissors: PoseScissorsV3,
  polish: PosePolishV3,
  stone: PoseStoneV3,
  binoculars: PoseBinocV3,
  clipboard: PoseClipV3,
  shrug: PoseShrugV3,
  confetti: PoseConfettiV3,
  dj: PoseDJV3,
};

function BoV3({ pose = 'wave', size = 120, nail = BO3.electric, animate = false, className = '', style = {} }) {
  const Pose = POSES_V3[pose] || POSES_V3.wave;
  return (
    <svg
      width={size} height={size} viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animate ? 'bo-bounce' : ''} ${className}`}
      style={style}
      aria-hidden="true"
    >
      <Pose nail={nail} />
    </svg>
  );
}

// App-icon: Bo silhouette with one painted claw poking out
function BoIcon({ size = 256, bg = '#0A0A0A', body = '#FF5A1F', nail = '#C6F432', radius = '22%' }) {
  return (
    <div style={{ width: size, height: size, background: bg, borderRadius: radius, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <svg width={size * 0.78} height={size * 0.78} viewBox="0 0 200 200" aria-hidden="true">
        <g fill={body}>
          <ellipse cx="100" cy="158" rx="30" ry="22" />
          <circle cx="100" cy="100" r="46" />
          <ellipse cx="86" cy="184" rx="11" ry="6" />
          <ellipse cx="114" cy="184" rx="11" ry="6" />
        </g>
        {/* eyes */}
        <g fill={bg}>
          <ellipse cx="84" cy="92" rx="6" ry="6" />
          <ellipse cx="116" cy="92" rx="6" ry="6" />
        </g>
        {/* mask */}
        <path d="M 64 80 Q 64 70 78 70 L 122 70 Q 136 70 136 80 Q 136 90 130 92 L 70 92 Q 64 90 64 80 Z" fill={bg} opacity="0.55" />
        {/* signature painted hand poking out */}
        <g transform="translate(150 130) rotate(-25)">
          <ellipse cx="0" cy="0" rx="14" ry="11" fill={body} />
          <path d="M -8 3 Q -10 14 -4 16 Q 0 8 -3 3 Z" fill={bg} />
          <path d="M  0 4 Q  0 16  6 14 Q  4 8  3 4 Z" fill={bg} />
          <path d="M  6 3 Q  14 10  9 16 Q  4 9  4 3 Z" fill={bg} />
          {/* painted */}
          <path d="M -8 6 Q -10 14 -4 16 Q -2 11 -4 6 Z" fill={nail} />
          <path d="M  0.4 6 Q  0.4 16  6 14 Q  4 10  3 6 Z" fill={nail} />
          <path d="M  6 6 Q  14 10  9 16 Q  6 11  5 6 Z" fill={nail} />
        </g>
      </svg>
    </div>
  );
}

Object.assign(window, { BoV3, BoIcon, BO3, POSES_V3 });
