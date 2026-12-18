import { useFullWidthRoot, usePublicStyles } from '../useFullWidthRoot';

// Temporary Tailgate Shop page until the real store is ready.

const NAVY = '#101f6b';
const BUY_URL = 'https://www.tailgatecards.com';

function Chevron() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>;
}

export default function Shop({ onHome }) {
  useFullWidthRoot();
  usePublicStyles('Shop · Tailgate Official');
  const home = e => { if (onHome) { e.preventDefault(); onHome(); } };

  return (
    <div className="tgo" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%', background: '#ffffff' }}>
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e3e7ef' }}>
        <div className="tg-nav" style={{ maxWidth: 1320, margin: '0 auto', padding: '14px 24px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16 }}>
          <a href="/" onClick={home} className="tg-d" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', justifySelf: 'start', minHeight: 44 }}><Chevron />Back</a>
          <a href="/" onClick={home} aria-label="Tailgate Official home"><img src="/brand/tailgate-wordmark-navy.png" alt="Tailgate" style={{ height: 40, width: 'auto', display: 'block' }} /></a>
          <span />
        </div>
      </header>

      <main style={{ flex: '1 0 auto', background: 'linear-gradient(180deg, #678df5 0%, #8fb0f2 50%, #c9e0f7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '72px 24px 96px' }}>
        <div style={{ maxWidth: 620, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, color: '#ffffff' }}>
          <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em' }}>Coming soon</span>
          <h1 className="tg-d" style={{ margin: 0, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.015em', color: '#ffffff', textShadow: '0 4px 18px rgba(8,30,90,0.25)' }}>The Tailgate Shop</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: '#ffffff' }}>Passes, gifts and Tailgate gear, all in one place. We're putting the finishing touches on it now.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 8 }}>
            <a className="tg-white tg-d" href={BUY_URL} target="_blank" rel="noopener noreferrer" style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', padding: '16px 30px', borderRadius: 999, background: '#ffffff', color: NAVY, textDecoration: 'none' }}>Get a Pass Today</a>
            <a className="tg-navy tg-d" href="/" onClick={home} style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', padding: '16px 30px', borderRadius: 999, background: NAVY, color: '#ffffff', textDecoration: 'none' }}>Back to Home</a>
          </div>
        </div>
      </main>

      <footer style={{ background: NAVY, color: '#c9d3f2' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, fontSize: 13 }}>
          <span>© 2026 Tailgate Systems Inc. · Bridgeport, West Virginia</span>
          <img src="/brand/tailgate-wordmark-white.png" alt="Tailgate" style={{ height: 32, width: 'auto' }} />
        </div>
      </footer>
    </div>
  );
}
