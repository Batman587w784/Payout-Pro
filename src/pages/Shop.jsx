import { useFullWidthRoot, usePublicStyles } from '../useFullWidthRoot';

// The Tailgate Shop: first gear drops, all sold out for now.

const NAVY = '#101f6b';
const BLUE = '#1b75eb';
const INSTAGRAM_URL = 'https://www.instagram.com/tailgate.usa/';

const PRODUCTS = [
  { name: 'Tailgate Tee', detail: 'White, classic fit', price: '$28', img: '/brand/shop/tee-white.jpg' },
  { name: 'Tailgate Tee', detail: 'Navy, classic fit', price: '$28', img: '/brand/shop/tee-navy.jpg' },
  { name: 'Tailgate Hoodie', detail: 'Navy, heavyweight', price: '$55', img: '/brand/shop/hoodie-navy.jpg' },
  { name: 'Tailgate Crewneck', detail: 'Heather grey', price: '$48', img: '/brand/shop/crew-grey.jpg' },
  { name: 'Tailgate Hat', detail: 'Navy, structured', price: '$30', img: '/brand/shop/hat.jpg' },
  { name: 'Tailgate Football', detail: 'Official size, leather', price: '$45', img: '/brand/shop/football.jpg' },
];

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

      <section style={{ background: 'linear-gradient(180deg, #678df5 0%, #8fb0f2 60%, #c9e0f7 100%)', padding: 'clamp(56px, 7vw, 88px) 24px clamp(48px, 6vw, 72px)' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, color: '#ffffff' }}>
          <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em' }}>Tailgate gear</span>
          <h1 className="tg-d" style={{ margin: 0, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.015em', color: '#ffffff', textShadow: '0 4px 18px rgba(8,30,90,0.25)' }}>The Tailgate Shop</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: '#ffffff' }}>Our first drops sold out. New gear is on the way, so follow along to catch the next one.</p>
          <a className="tg-navy tg-d" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{ marginTop: 6, fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', padding: '16px 30px', borderRadius: 999, background: NAVY, color: '#ffffff', textDecoration: 'none' }}>Follow @tailgate.usa</a>
        </div>
      </section>

      <main style={{ flex: '1 0 auto', background: '#f6f7fa' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'clamp(40px, 6vw, 72px) 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))', gap: 24 }}>
          {PRODUCTS.map(p => (
            <article key={p.img} style={{ background: '#ffffff', borderRadius: 16, overflow: 'hidden', border: '1px solid #e9edf3', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', aspectRatio: '1 / 1', background: '#eef1f6' }}>
                <img src={p.img} alt={`${p.name}, ${p.detail}`} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.88 }} />
                <span className="tg-d" style={{ position: 'absolute', top: 14, left: 14, background: NAVY, color: '#ffffff', fontSize: 12, fontWeight: 800, letterSpacing: '0.12em', padding: '7px 12px', borderRadius: 999 }}>Sold out</span>
              </div>
              <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: 4, flex: '1 1 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                  <h2 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: '#1a1d24' }}>{p.name}</h2>
                  <span style={{ fontSize: 16, fontWeight: 600, color: '#9aa1ae', textDecoration: 'line-through' }}>{p.price}</span>
                </div>
                <span style={{ fontSize: 14, color: '#6b7280' }}>{p.detail}</span>
                <button type="button" disabled style={{ marginTop: 14, fontSize: 14, fontWeight: 700, padding: 13, borderRadius: 999, border: 'none', background: '#e9edf3', color: '#6b7280', cursor: 'not-allowed' }}>Sold out</button>
              </div>
            </article>
          ))}
        </div>
        <p style={{ margin: '0 auto', padding: '0 24px 72px', textAlign: 'center', fontSize: 15, color: '#3d424e' }}>Questions about gear? <a href="mailto:shuffman@tailgateofficial.com" style={{ color: BLUE, fontWeight: 600 }}>Email us</a> · <a href="/" onClick={home} style={{ color: BLUE, fontWeight: 600 }}>Back to Home</a></p>
      </main>

      <footer style={{ background: NAVY, color: '#c9d3f2' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, fontSize: 13 }}>
          <span>© 2026 Tailgate Systems Inc.</span>
          <img src="/brand/tailgate-wordmark-white.png" alt="Tailgate" style={{ height: 32, width: 'auto' }} />
        </div>
      </footer>
    </div>
  );
}
