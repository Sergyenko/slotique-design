// Slotique shared UI primitives — DISCO edition with baby-sloth mascot
// Exposes globals: Ic, ICONS, Wordmark, Avatar, ImgPh, MascotPh, Stars, Badge, Sloth

const ICONS = {
  search: "M11 19a8 8 0 1 1 5.3-14M21 21l-4.3-4.3",
  cal: "M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 3v4m8-4v4",
  pin: "M12 22s8-7 8-13a8 8 0 0 0-16 0c0 6 8 13 8 13zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  star: "M12 2l3 7 7 .8-5.3 4.8 1.6 7.4L12 18.3l-6.3 3.7 1.6-7.4L2 9.8 9 9z",
  arrowR: "M5 12h14M13 5l7 7-7 7",
  arrowL: "M19 12H5M11 19l-7-7 7-7",
  check: "M5 12l5 5L20 7",
  x: "M6 6l12 12M18 6l-12 12",
  bell: "M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9zM10 21a2 2 0 0 0 4 0",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z",
  user: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  menu: "M3 12h18M3 6h18M3 18h18",
  filter: "M3 5h18M6 12h12M10 19h4",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12",
  card: "M3 7h18v12H3zM3 11h18M7 16h2",
  apple: "M16 2c0 2-1.5 4-3.5 4 0-2 1.5-4 3.5-4zM18 16c-.7 1.5-1.5 3-2.8 3-1.4 0-1.8-.9-3.2-.9s-1.9.9-3.2.9c-1.3 0-2.2-1.4-3-2.8-1.5-2.5-2.6-7.1-1.1-10 .8-1.5 2.2-2.4 3.7-2.4 1.3 0 2.2.9 3.5.9s2.1-.9 3.6-.9c1.4 0 2.7.7 3.5 2-1.5 1-2.5 2.7-2.5 4.5 0 2.1 1.5 3.8 3.4 4.6-.4 1.1-.8 2.1-1.9 1.1z",
  google: "M22 11h-9v3.5h5.4c-.3 1.4-1 2.6-2.1 3.4l3.3 2.6c2-1.8 3-4.5 3-7.5 0-.7-.1-1.4-.2-2zM12 22c2.7 0 5-1 6.6-2.5l-3.3-2.6c-.9.6-2 1-3.3 1-2.5 0-4.6-1.7-5.4-4l-3.4 2.6c1.6 3.3 5 5.5 8.8 5.5zM5.6 13.9a6 6 0 0 1 0-3.8L2.2 7.5A10 10 0 0 0 2 12c0 1.6.4 3.1 1 4.5l3.4-2.6zM12 5.5c1.5 0 2.8.5 3.8 1.5l2.9-2.9C16.9 2.5 14.7 1.5 12 1.5c-3.8 0-7.2 2.2-8.8 5.5l3.4 2.6c.8-2.3 2.9-4 5.4-4z",
  qr: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 14h3M14 18h3v3M21 18v3",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  trash: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  more: "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  chevR: "M9 6l6 6-6 6",
  chevL: "M15 6l-6 6 6 6",
  chevD: "M6 9l6 6 6-6",
  sparkle: "M12 3l2.4 6L21 11l-6 2.5L12 21l-3-7.5L3 11l6.5-1.9L12 3z",
};

const Ic = ({ d, size = 18, stroke = 1.7, ...rest }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}
       strokeLinecap="round" strokeLinejoin="round" width={size} height={size} {...rest}>
    <path d={d}/>
  </svg>
);

/* ===========  BABY SLOTH MASCOT (with the big nails!)  ===========
   A chubby baby three-toed sloth — round face, mask stripes, smiley closed
   eyes, big curved claws hanging from puffy paws.                          */
function Sloth({ size = 64, variant = 'face', tone = 'pink', mood = 'happy', extras }) {
  const palettes = {
    pink:  { fur: '#D6A98C', furD: '#A8826A', face: '#FFEDDC', cheek: '#FF6FA9', accent: '#FF2E93', claw: '#3A2350' },
    night: { fur: '#5B2FD8', furD: '#1F0F2E', face: '#E5DBFF', cheek: '#FF2E93', accent: '#00E5FF', claw: '#0F0824' },
    cream: { fur: '#E5C8AE', furD: '#A8826A', face: '#FFF3E5', cheek: '#FF8FBE', accent: '#8B5CF6', claw: '#1F0F2E' },
    cyan:  { fur: '#8B5CF6', furD: '#5B2FD8', face: '#E5DBFF', cheek: '#FF2E93', accent: '#00E5FF', claw: '#0F0824' },
  };
  const p = palettes[tone] || palettes.pink;
  const ink = '#1F0F2E';
  const eyes = {
    happy:   'M -2.6 0 q 2.6 -2.6 5.2 0',
    sleepy:  'M -2.6 0 q 2.6 -1.2 5.2 0',
    excited: 'M -2.6 -0.7 q 2.6 -3.2 5.2 0',
  };
  const eyeD = eyes[mood] || eyes.happy;
  const uid = `${tone}-${variant}`;

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ display: 'block' }}>
      <defs>
        <radialGradient id={`furG-${uid}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor={p.fur}/>
          <stop offset="100%" stopColor={p.furD}/>
        </radialGradient>
        <linearGradient id={`clawG-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7FB"/>
          <stop offset="40%" stopColor="#F0E2D0"/>
          <stop offset="100%" stopColor={p.claw}/>
        </linearGradient>
      </defs>

      {variant === 'full' && (
        <>
          {/* Body */}
          <ellipse cx="50" cy="72" rx="24" ry="18" fill={`url(#furG-${uid})`}/>
          <ellipse cx="50" cy="74" rx="16" ry="12" fill={p.face} opacity="0.7"/>

          {/* LEFT arm + BIG CLAWS */}
          <g transform="rotate(-18 28 62)">
            <ellipse cx="28" cy="62" rx="9" ry="15" fill={`url(#furG-${uid})`}/>
            {/* Three big curved claws */}
            <g transform="translate(28 76)">
              <path d="M -7 0 Q -9 6 -6 11 Q -4.5 8 -5 0 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.8"/>
              <path d="M -1 1 Q -1 8 1.5 13 Q 3 9 2 1 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.8"/>
              <path d="M 5 0 Q 7 6 9 10 Q 9.5 6 8 0 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.8"/>
            </g>
          </g>

          {/* RIGHT arm + BIG CLAWS */}
          <g transform="rotate(18 72 62)">
            <ellipse cx="72" cy="62" rx="9" ry="15" fill={`url(#furG-${uid})`}/>
            <g transform="translate(72 76)">
              <path d="M -8 0 Q -10 6 -8 11 Q -6.5 8 -7 0 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.8"/>
              <path d="M -1 1 Q -1 8 1.5 13 Q 3 9 2 1 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.8"/>
              <path d="M 5 0 Q 7 6 9 10 Q 9.5 6 8 0 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.8"/>
            </g>
          </g>

          {/* Tiny tummy fluff lines */}
          <path d="M44 70 q2 4 0 8 M50 68 q2 5 0 10 M56 70 q-2 4 0 8" stroke={p.furD} strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.5"/>
        </>
      )}

      {/* HEAD — chunky pear shape, slightly wider than tall */}
      <g>
        <path d="M50 10
                 C 26 10, 14 26, 14 46
                 C 14 64, 28 80, 50 80
                 C 72 80, 86 64, 86 46
                 C 86 26, 74 10, 50 10 Z"
              fill={`url(#furG-${uid})`}/>

        {/* Soft baby fuzz tufts on top */}
        <path d="M40 12 q1 -5 3 -2 M48 9 q1 -6 3 -2 M57 10 q2 -5 3 -1 M65 14 q2 -4 3 -1"
              stroke={p.furD} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85"/>

        {/* Inner heart-shaped face */}
        <path d="M50 22
                 C 34 22, 26 32, 26 44
                 C 26 58, 38 68, 50 68
                 C 62 68, 74 58, 74 44
                 C 74 32, 66 22, 50 22 Z"
              fill={p.face}/>

        {/* Signature sloth eye-mask stripes */}
        <path d="M28 38 Q34 30 44 34 Q42 40 38 44 Q32 44 28 38z" fill={p.furD} opacity="0.55"/>
        <path d="M72 38 Q66 30 56 34 Q58 40 62 44 Q68 44 72 38z" fill={p.furD} opacity="0.55"/>

        {/* Eyes — happy closed arcs */}
        <g transform="translate(36 44)" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round">
          <path d={eyeD}/>
        </g>
        <g transform="translate(58 44)" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round">
          <path d={eyeD}/>
        </g>

        {/* Tiny eyelash flicks */}
        <path d="M34 42 q-1.6 -1.4 -2.4 -3 M64 42 q1.6 -1.4 2.4 -3" stroke={ink} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.8"/>

        {/* Pink cheeks */}
        <ellipse cx="32" cy="54" rx="4.5" ry="3" fill={p.cheek} opacity="0.55"/>
        <ellipse cx="68" cy="54" rx="4.5" ry="3" fill={p.cheek} opacity="0.55"/>

        {/* Snout + nose */}
        <ellipse cx="50" cy="56" rx="7" ry="5" fill={p.face} stroke={p.furD} strokeWidth="0.6" opacity="0.95"/>
        <path d="M46 50 Q50 47 54 50 Q53 54 50 55 Q47 54 46 50z" fill={ink}/>
        {/* Smile */}
        <path d="M46 58 Q50 62 54 58" stroke={ink} strokeWidth="1.7" fill="none" strokeLinecap="round"/>
        <path d="M50 55 v3" stroke={ink} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      </g>

      {variant === 'face' && (
        <>
          {/* Puffy paws peeking from below + BIG curved claws */}
          {/* LEFT paw */}
          <ellipse cx="22" cy="84" rx="11" ry="7" fill={`url(#furG-${uid})`}/>
          <g>
            <path d="M14 86 Q11 92 14 96 Q17 93 16 86 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.9"/>
            <path d="M21 88 Q20 94 23 98 Q25 94 24 87 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.9"/>
            <path d="M28 86 Q29 92 32 95 Q32 90 30 86 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.9"/>
          </g>

          {/* RIGHT paw */}
          <ellipse cx="78" cy="84" rx="11" ry="7" fill={`url(#furG-${uid})`}/>
          <g>
            <path d="M86 86 Q89 92 86 96 Q83 93 84 86 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.9"/>
            <path d="M79 88 Q80 94 77 98 Q75 94 76 87 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.9"/>
            <path d="M72 86 Q71 92 68 95 Q68 90 70 86 Z" fill={`url(#clawG-${uid})`} stroke={p.claw} strokeWidth="0.9"/>
          </g>
        </>
      )}

      {extras === 'sparkle' && (
        <g fill={p.accent}>
          <path d="M14 22 l1.5 3.5 L19 27 l-3.5 1.5 L14 32 l-1.5-3.5 L9 27 l3.5-1.5z"/>
          <path d="M86 18 l1 2.4 L89.4 21.4 L87 22.4 L86 25 L85 22.4 L82.6 21.4 L85 20.4z"/>
        </g>
      )}
    </svg>
  );
}

/* Wordmark — "Slot[sloth]que" — sloth replaces the dot of the i */
function Wordmark({ size = 28, dark = false }) {
  const slothSize = size * 0.95;
  return (
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: size,
                   color: dark ? '#fff' : 'var(--charcoal)', letterSpacing: '-0.02em',
                   display: 'inline-flex', alignItems: 'center', gap: size * 0.12 }}>
      <Sloth size={slothSize} variant="face" tone={dark ? 'cyan' : 'pink'} extras="sparkle"/>
      <span><span style={{ color: dark ? '#fff' : 'var(--hot-pink)' }}>Slot</span><span style={{ color: dark ? '#fff' : 'var(--electric-violet)' }}>ique</span></span>
    </span>
  );
}

function Avatar({ initials, color = 'sage', size = 36 }) {
  const styles = {
    sage: { background: 'var(--electric-violet-100)', color: 'var(--electric-violet-700)', border: '1px solid #CFC0FF' },
    terra: { background: 'var(--hot-pink-100)', color: 'var(--hot-pink-700)', border: '1px solid #FFB8D7' },
    charcoal: { background: 'var(--midnight)', color: '#fff' },
    cream: { background: 'var(--cream-200)', color: 'var(--charcoal-700)' },
    cyan: { background: 'var(--neon-cyan-100)', color: 'var(--neon-cyan-700)' },
  };
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', display: 'inline-flex',
                   alignItems: 'center', justifyContent: 'center', fontWeight: 600,
                   fontSize: size * 0.36, flexShrink: 0, ...styles[color] }}>{initials}</span>
  );
}

function ImgPh({ label, h = 160, tone = 'cream', radius = 'var(--r-md)', style = {} }) {
  return <div className={`imgph ${tone === 'sage' ? 'imgph-sage' : tone === 'terra' ? 'imgph-terra' : ''}`}
              style={{ height: h, borderRadius: radius, ...style }}>{label}</div>;
}

/* MascotPh — now a real baby sloth, with optional caption pose label */
function MascotPh({ pose, size = 100, tone = 'pink', mood = 'happy', variant = 'face' }) {
  return (
    <div className="mascot-ph" style={{ width: size, height: size + (pose ? 18 : 0) }}>
      <Sloth size={size} variant={variant} tone={tone} mood={mood} extras="sparkle"/>
      {pose && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--charcoal-500)', marginTop: 4 }}>{pose}</div>}
    </div>
  );
}

function Stars({ rating = 4.9, count }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 600 }}>
      <Ic d={ICONS.star} size={14} style={{ color: 'var(--disco-gold)', fill: 'var(--disco-gold)' }}/>
      {rating}
      {count && <span style={{ color: 'var(--charcoal-500)', fontWeight: 400 }}>({count})</span>}
    </span>
  );
}

function Badge({ children, tone = 'sage' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

Object.assign(window, { Ic, ICONS, Wordmark, Avatar, ImgPh, MascotPh, Stars, Badge, Sloth });
