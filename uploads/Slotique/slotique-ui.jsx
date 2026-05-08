/* global React */
// Slotique UI primitives — modern, bold direction.
// Wordmark with hooked-Q, app icon, common chrome bits.
// Loaded as Babel script after bo.jsx.

// === Wordmark ===
// "Slotique" in display, weight 700; the Q has a custom hooked descender.
function Wordmark({ size = 28, color = 'var(--ink)', accent = 'var(--electric)', className = '', style = {} }) {
  // We render text + an SVG Q-hook overlay so it works without the actual Geist font.
  const fontSize = size;
  return (
    <span
      className={`slotique-wordmark ${className}`}
      style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: `${fontSize}px`,
        letterSpacing: '-0.035em',
        color,
        lineHeight: 1,
        display: 'inline-flex',
        alignItems: 'baseline',
        ...style,
      }}
    >
      Slotique
      <svg
        width={fontSize * 0.34}
        height={fontSize * 0.5}
        viewBox="0 0 20 28"
        style={{ marginLeft: -fontSize * 0.32, marginBottom: -fontSize * 0.12, overflow: 'visible' }}
        aria-hidden="true"
      >
        {/* the Q's curl: a small hook coming from the tail of the e/Q area */}
        <path
          d={`M 2 6 Q 14 14 16 22 Q 14 26 8 24`}
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

// === App icon — Ink tile with Bo silhouette ===
function AppIcon({ size = 64, radius = '22%' }) {
  return (
    <div
      style={{
        width: size, height: size,
        background: 'var(--ink)',
        borderRadius: radius,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: 'var(--sh-soft1)',
      }}
    >
      <BoSilhouette size={size * 0.78} color="var(--electric)" />
    </div>
  );
}

// === Monogram ===
function Monogram({ size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '22%', background: 'var(--ink)',
      color: 'var(--electric)', fontFamily: 'var(--font-display)', fontWeight: 700,
      fontSize: size * 0.5, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      letterSpacing: '-0.04em',
    }}>S.</div>
  );
}

// === Star rating ===
function Stars({ value = 4.8, size = 14, showCount, count }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}>
      <svg width={size} height={size} viewBox="0 0 20 20" fill="var(--ink)"><path d="M10 1.5 L12.6 7.3 L19 8.1 L14.3 12.4 L15.6 18.5 L10 15.4 L4.4 18.5 L5.7 12.4 L1 8.1 L7.4 7.3 Z" /></svg>
      <span className="tabular">{value.toFixed(1)}</span>
      {showCount && <span style={{ color: 'var(--slate)', fontWeight: 400 }} className="tabular">({count})</span>}
    </span>
  );
}

// === Tab bar (mobile) ===
function MobileTabBar({ active = 'home' }) {
  const items = [
    { id: 'home', label: 'Home',
      icon: <path d="M3 12 L12 4 L21 12 V20 A1 1 0 0 1 20 21 H14 V14 H10 V21 H4 A1 1 0 0 1 3 20 Z" /> },
    { id: 'search', label: 'Search',
      icon: <g><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5 L21 21" strokeLinecap="round" /></g> },
    { id: 'bookings', label: 'Bookings',
      icon: <g><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 9 H20 M9 3 V7 M15 3 V7" strokeLinecap="round" /></g> },
    { id: 'inbox', label: 'Inbox',
      icon: <path d="M4 6 H20 V18 H4 Z M4 6 L12 13 L20 6" strokeLinejoin="round" /> },
    { id: 'profile', label: 'You',
      icon: <g><circle cx="12" cy="8" r="4" /><path d="M4 21 Q4 14 12 14 Q20 14 20 21" /></g> },
  ];
  return (
    <nav style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      height: 84, background: 'var(--surface)', borderTop: '1px solid var(--fog)',
      display: 'flex', alignItems: 'flex-start', paddingTop: 10,
    }}>
      {items.map(it => {
        const isActive = active === it.id;
        return (
          <button key={it.id} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: 'none', border: 'none', cursor: 'pointer',
            color: isActive ? 'var(--electric)' : 'var(--slate)',
            fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-body)',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{it.icon}</svg>
            {it.label}
          </button>
        );
      })}
    </nav>
  );
}

// === Status bar (mobile, iOS) ===
function IOSStatus({ time = '9:41', dark = false }) {
  const fg = dark ? '#fff' : 'var(--ink)';
  return (
    <div style={{
      height: 44, padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 15, color: fg, fontVariantNumeric: 'tabular-nums',
    }}>
      <span>{time}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {/* signal */}
        <svg width="18" height="11" viewBox="0 0 18 11" fill={fg}><rect x="0" y="7" width="3" height="4" rx="0.5"/><rect x="5" y="5" width="3" height="6" rx="0.5"/><rect x="10" y="2" width="3" height="9" rx="0.5"/><rect x="15" y="0" width="3" height="11" rx="0.5"/></svg>
        {/* wifi */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill={fg}><path d="M8 11 L11 8 Q9.5 6.5 8 6.5 Q6.5 6.5 5 8 Z"/><path d="M8 5 Q4.5 5 2 7.5 L0 5.5 Q3.5 2 8 2 Q12.5 2 16 5.5 L14 7.5 Q11.5 5 8 5 Z" opacity=".75"/></svg>
        {/* battery */}
        <svg width="26" height="12" viewBox="0 0 26 12"><rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke={fg} opacity=".5"/><rect x="2" y="2" width="18" height="8" rx="1.5" fill={fg}/><rect x="23" y="4" width="2" height="4" rx="1" fill={fg} opacity=".5"/></svg>
      </div>
    </div>
  );
}

// === Generic phone shell (replaces ios_frame for compact use) ===
function PhoneShell({ children, label, dark = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
      <div style={{
        width: 390, height: 844, position: 'relative',
        background: dark ? 'var(--ink)' : 'var(--paper)',
        borderRadius: 48, overflow: 'hidden',
        border: '10px solid #111', boxShadow: 'var(--sh-pop)',
      }}>
        {/* notch */}
        <div style={{
          position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
          width: 124, height: 32, background: '#000', borderRadius: 999, zIndex: 50,
        }} />
        {children}
      </div>
      {label && <div className="t-cap">{label}</div>}
    </div>
  );
}

// === Sidebar (business platform) ===
function Sidebar({ active = 'calendar' }) {
  const items = [
    ['calendar', 'Calendar'],
    ['sales', 'Sales'],
    ['clients', 'Clients'],
    ['catalog', 'Catalog'],
    ['marketing', 'Marketing'],
    ['team', 'Team'],
    ['reports', 'Reports'],
    ['online', 'Online'],
    ['inbox', 'Inbox'],
    ['settings', 'Settings'],
  ];
  return (
    <aside style={{
      width: 240, height: '100%', background: 'var(--ink)', color: '#fff',
      padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 4,
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px 20px' }}>
        <Monogram size={28} />
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '-0.02em', fontSize: 14, color: '#fff' }}>Slotique <span style={{ color: 'var(--slate)', fontWeight: 500 }}>Pro</span></span>
      </div>
      {items.map(([id, label]) => (
        <button key={id} style={{
          background: active === id ? 'rgba(255,255,255,0.08)' : 'transparent',
          color: active === id ? '#fff' : 'rgba(255,255,255,0.6)',
          border: 'none', textAlign: 'left',
          padding: '9px 12px', borderRadius: 10,
          fontFamily: 'var(--font-body)', fontWeight: active === id ? 600 : 500, fontSize: 14,
          cursor: 'pointer',
        }}>{label}</button>
      ))}
      <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="avatar" style={{ width: 32, height: 32, fontSize: 12, background: 'var(--electric)' }}>RA</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Ren Alvarez</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Forma Studio · Owner</span>
        </div>
      </div>
    </aside>
  );
}

Object.assign(window, { Wordmark, AppIcon, Monogram, Stars, MobileTabBar, IOSStatus, PhoneShell, Sidebar });
