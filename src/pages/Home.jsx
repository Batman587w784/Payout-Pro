import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useFullWidthRoot, usePublicStyles, useRotator } from '../useFullWidthRoot';

// tailgateofficial.com homepage, built from the "Homepage v2: brand home" design.
// Get Started and the account icon open the team login (onGetStarted).

const NAVY = '#101f6b';
const BLUE = '#1b75eb';
const BLUE_DEEP = '#114e9e';
const BLUE_SOFT = '#e2effb';
const BODY = '#3d424e';
const ON_NAVY = '#dfe6fb';
const SKY = '#9fc2f5';
const FUNDRAISE_URL = 'https://www.jointailgate.com';
// Add the real page links when they're ready.
const FACEBOOK_URL = '#';
const YOUTUBE_URL = '#';

// Hero banners. Drop finished art into public/brand/ and set `image`
// (1440 x 600 works best); the colour shows until then. A banner whose art already
// has its words in it sets `art` instead: the whole banner becomes one link and the
// words below are kept only for screen readers.
const BANNERS = [
  { bg: BLUE, image: null, eyebrow: 'Now available', eyebrowColor: '#ffffff', title: 'Season of Giving', text: 'Nationwide discounts are now available with the Tailgate Pass.', light: true, cta: 'Shop the Store', action: '/shop', ctaStyle: 'white', shadow: true, art: '/brand/season-of-giving.jpg', artFill: 'linear-gradient(180deg, #678df5 0%, #6f93f3 14%, #a8c6f0 86%, #acd1f4 100%)' },
  { reels: true, eyebrow: 'Creator program', title: 'Become a Tailgate Creator', text: 'A paid content partnership plus commission, with your own payout dashboard.', cta: 'Apply Now', action: '#apply' },
];

// Reels and top posts from @tailgate.usa creators, shown in the moving columns of the creator banner.
const REEL_COLUMNS = [
  ['sorority', 'they-tap', 'local-discounts', 'not-work'],
  ['seconds-not-weeks', 'lets-go', 'new-way', 'raise-20m'],
  ['knows-ball', 'simplest-way', 'sunglasses', 'zero-risk'],
];
const APP_URL = 'https://www.tailgatecards.com';

const ANNOUNCEMENTS = [
  'Now accepting Tailgate Creators for 2027',
  'Discounts nationwide with the Tailgate Pass',
  'Every pass sends money straight to the program',
];

const STORE = [
  { title: 'Apply Now', text: 'Become a Tailgate Creator. Paid content partnership plus commission.', cta: 'Apply', href: '#apply', bg: BLUE_SOFT, image: '/brand/cards/apply-creator.jpg' },
  { title: 'Visit Shop', text: 'Tees, hoodies, hats and past drops.', cta: 'Visit Shop', href: '/shop', bg: BLUE, image: '/brand/shop/tee-navy.jpg' },
  { title: 'Team Portal', text: 'Earnings, deals and payment history for the team.', cta: 'Log In', href: 'login', bg: '#f4f6f9', image: '/brand/cards/team-portal.jpg' },
  { title: 'Gift a Pass', text: 'Send a pass and support a team in their name.', cta: 'Gift a Pass', href: FUNDRAISE_URL, bg: BLUE_SOFT, image: '/brand/cards/gift-a-pass.jpg' },
  { title: 'Start a Fundraiser', text: 'Sign up your team, league, chapter or school in the Tailgate app.', cta: 'Get Started', href: APP_URL, bg: NAVY, image: '/brand/cards/start-fundraiser.jpg' },
];

const pill = (kind) => ({
  alignSelf: 'flex-start', fontSize: 15, fontWeight: 800, letterSpacing: '0.06em', padding: '18px 36px', borderRadius: 999, textDecoration: 'none', border: 'none', cursor: 'pointer',
  background: kind === 'white' ? '#ffffff' : NAVY, color: kind === 'white' ? NAVY : '#ffffff',
});

function Chevron({ dir = 'right', size = 16, color = NAVY, width = 2.4 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

function Check({ color = SKY }) {
  return <svg aria-hidden="true" style={{ flex: 'none', marginTop: 2 }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>;
}

// Saves a creator application or newsletter signup. The table only accepts inserts;
// nobody can read it from the website.
async function saveLead(row) {
  const { error } = await supabase.from('website_leads').insert(row);
  return error;
}

export default function Home({ onGetStarted, onNavigate }) {
  useFullWidthRoot();
  usePublicStyles('Tailgate Official');
  const [a, goA] = useRotator(ANNOUNCEMENTS.length, 4500);
  const [s, goS] = useRotator(BANNERS.length, 7000);
  const [app, setApp] = useState({ name: '', email: '', handles: '', audience: 'Youth sports parents', why: '' });
  const [appState, setAppState] = useState({ busy: false, done: false, error: '' });
  const [news, setNews] = useState('');
  const [newsState, setNewsState] = useState({ busy: false, done: false, error: '' });

  const act = (target) => (e) => {
    if (target === 'login') { e.preventDefault(); onGetStarted(); }
    else if (onNavigate && /^\/[a-z]/.test(target)) { e.preventDefault(); onNavigate(target); }
  };
  const href = (target) => (target === 'login' ? '/login' : target);
  const ext = (target) => (/^https?:/.test(target) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

  const scrollRow = (dx) => { const el = document.getElementById('tg-row'); if (el) el.scrollBy({ left: dx, behavior: 'smooth' }); };

  const submitApp = async (e) => {
    e.preventDefault();
    if (!app.name.trim() || !/^\S+@\S+\.\S+$/.test(app.email.trim())) { setAppState({ busy: false, done: false, error: 'Add your name and a valid email.' }); return; }
    setAppState({ busy: true, done: false, error: '' });
    const err = await saveLead({ kind: 'creator', name: app.name.trim().slice(0, 120), email: app.email.trim().slice(0, 200), handles: app.handles.trim().slice(0, 300), audience: app.audience, message: app.why.trim().slice(0, 2000) });
    setAppState(err ? { busy: false, done: false, error: 'That didn’t go through. Try again, or email shuffman@tailgateofficial.com.' } : { busy: false, done: true, error: '' });
  };
  const submitNews = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(news.trim())) { setNewsState({ busy: false, done: false, error: 'Enter a valid email.' }); return; }
    setNewsState({ busy: true, done: false, error: '' });
    const err = await saveLead({ kind: 'newsletter', email: news.trim().slice(0, 200) });
    setNewsState(err ? { busy: false, done: false, error: 'That didn’t go through. Try again.' } : { busy: false, done: true, error: '' });
  };

  const input = { fontFamily: 'inherit', fontSize: 15, padding: '13px 14px', border: '1px solid #c3cbdb', borderRadius: 10, background: '#ffffff', color: '#1a1d24' };
  const label = { fontSize: 14, fontWeight: 600 };
  const B = BANNERS[s];

  return (
    <div className="tgo" style={{ background: '#ffffff', width: '100%' }}>

      {/* 1. Rotating announcement bar */}
      <div style={{ background: NAVY, color: '#ffffff' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 16px', minHeight: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <button type="button" aria-label="Previous announcement" onClick={() => goA(a - 1)} style={{ flex: 'none', width: 44, height: 40, background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Chevron dir="left" size={14} color="currentColor" width={2.6} /></button>
          <div className="tg-d" aria-live="polite" style={{ flex: '1 1 auto', textAlign: 'center', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', padding: '8px 0' }}>
            <span key={a} className="tg-in" style={{ display: 'inline-block' }}>{ANNOUNCEMENTS[a]}</span>
          </div>
          <button type="button" aria-label="Next announcement" onClick={() => goA(a + 1)} style={{ flex: 'none', width: 44, height: 40, background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Chevron size={14} color="currentColor" width={2.6} /></button>
        </div>
      </div>

      {/* 2. Header: links left, logo centered, actions right */}
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e3e7ef' }}>
        <nav className="tg-nav tg-head" aria-label="Main" style={{ maxWidth: 1320, margin: '0 auto', padding: '14px 32px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '12px 24px' }}>
          <div className="tg-d" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 30px', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em' }}>
            <a href="#creators">Become a Creator</a>
            <a href="/shop" onClick={act('/shop')}>Store</a>
            <a href="#apply">Apply Now</a>
          </div>
          <a href="/" aria-label="Tailgate Official home" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><img src="/brand/tailgate-wordmark-navy.png" alt="Tailgate" style={{ height: 46, width: 'auto', display: 'block' }} /></a>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6 }}>
            <a className="tg-navy tg-d" href="/login" onClick={act('login')} style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', padding: '13px 24px', background: NAVY, borderRadius: 999, color: '#ffffff', marginRight: 8, textDecoration: 'none' }}>Get Started</a>
            <a className="tg-icon" href="/login" onClick={act('login')} aria-label="Account" style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff' }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3.2" /><path d="M5.8 19a7 7 0 0 1 12.4 0" /></svg></a>
            <a className="tg-icon" href="/shop" onClick={act('/shop')} aria-label="Shop" style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff' }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12l1 13H5z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg></a>
          </div>
        </nav>
      </header>

      {/* 3. Hero slider: creator reels, Season of Giving */}
      <section id="top" aria-roledescription="carousel" aria-label="Featured" style={{ position: 'relative', overflow: 'hidden' }}>
        <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', margin: 0 }}>Tailgate Official</h1>
        {B.reels ? (
          <div key={s} className="tg-in tg-reels">
            <div className="tg-reels-text">
              <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#ffffff' }}>{B.eyebrow}</span>
              <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(42px, 5.6vw, 80px)', lineHeight: 0.98, letterSpacing: '-0.015em', color: '#ffffff', textShadow: '0 4px 18px rgba(40,30,120,0.3)' }}>{B.title}</h2>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: '#ffffff' }}>{B.text}</p>
              <a className="tg-white tg-d" href={B.action} style={pill('white')}>{B.cta}</a>
            </div>
            <div className="tg-reel-row" aria-hidden="true">
              {REEL_COLUMNS.map((col, c) => (
                <div key={c} className="tg-reel-col">
                  <div className={`tg-reel-track ${c % 2 ? 'tg-down' : ''}`} style={{ animationDuration: `${38 + c * 7}s` }}>
                    {[...col, ...col].map((n, i) => <img key={n + i} src={`/brand/posts/${n}.jpg`} alt="" />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : B.art ? (
          <a key={s} className="tg-in tg-art" href={href(B.action)} onClick={act(B.action)} style={{ position: 'relative', minHeight: 'max(440px, 36vw)', display: 'block', backgroundColor: '#9fc0f2', backgroundImage: `url(${B.art}), ${B.artFill}`, textDecoration: 'none' }}>
            <span className="tg-art-fade" aria-hidden="true" />
            <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>{B.eyebrow}: {B.title}. {B.text} {B.cta}</span>
          </a>
        ) : (
        <div key={s} className="tg-in" style={{ position: 'relative', minHeight: 'max(440px, 36vw)', display: 'flex', alignItems: 'center' }}>
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: B.bg, backgroundImage: B.image ? `url(${B.image})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 1320, margin: '0 auto', padding: '72px clamp(24px, 7vw, 96px) 84px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 22, color: B.light ? '#ffffff' : NAVY }}>
            <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: B.eyebrowColor, textShadow: B.shadow ? '0 2px 8px rgba(8,30,90,0.45)' : 'none' }}>{B.eyebrow}</span>
            {(() => { const H = B.h || 'h2'; return <H className="tg-d" style={{ margin: 0, maxWidth: 760, fontSize: 'clamp(42px, 5.6vw, 80px)', lineHeight: 0.98, letterSpacing: '-0.015em', color: B.light ? '#ffffff' : NAVY, textShadow: B.shadow ? '0 4px 18px rgba(8,30,90,0.45)' : 'none' }}>{B.title}</H>; })()}
            <p style={{ margin: 0, maxWidth: 540, fontSize: 19, lineHeight: 1.55, color: B.light ? (B.shadow ? '#ffffff' : ON_NAVY) : BODY, textShadow: B.shadow ? '0 2px 8px rgba(8,30,90,0.45)' : 'none' }}>{B.text}</p>
            <a className={`${B.ctaStyle === 'white' ? 'tg-white' : 'tg-navy'} tg-d`} href={href(B.action)} onClick={act(B.action)} style={pill(B.ctaStyle)}>{B.cta}</a>
          </div>
        </div>
        )}
        <button className="tg-arrow" type="button" aria-label="Previous banner" onClick={() => goS(s - 1)} style={{ position: 'absolute', zIndex: 2, left: 24, top: '50%', marginTop: -24, width: 48, height: 48, borderRadius: '50%', background: '#ffffff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(16,31,107,0.18)' }}><Chevron dir="left" size={18} /></button>
        <button className="tg-arrow" type="button" aria-label="Next banner" onClick={() => goS(s + 1)} style={{ position: 'absolute', zIndex: 2, right: 24, top: '50%', marginTop: -24, width: 48, height: 48, borderRadius: '50%', background: '#ffffff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(16,31,107,0.18)' }}><Chevron size={18} /></button>
        <div style={{ position: 'absolute', zIndex: 2, left: 0, right: 0, bottom: 8, display: 'flex', justifyContent: 'center' }}>
          {BANNERS.map((_, i) => (
            <button key={i} type="button" aria-label={`Show banner ${i + 1}`} aria-current={i === s} onClick={() => goS(i)} style={{ width: 44, height: 44, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ display: 'block', height: 10, borderRadius: 999, border: `1px solid ${NAVY}`, width: i === s ? 28 : 10, background: i === s ? '#ffffff' : 'rgba(255,255,255,0.35)', transition: 'width .2s ease' }} />
            </button>
          ))}
        </div>
      </section>

      {/* 4. Options carousel */}
      <section id="store" style={{ background: '#ffffff' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '72px 32px 88px', position: 'relative' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 32 }}>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(30px, 3.4vw, 44px)', lineHeight: 1.02, letterSpacing: '-0.01em', color: NAVY }}>Everything Tailgate</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="tg-ghost" type="button" aria-label="Scroll back" onClick={() => scrollRow(-584)} style={{ width: 46, height: 46, borderRadius: '50%', background: '#ffffff', border: '1px solid #d3d9e6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Chevron dir="left" /></button>
              <button className="tg-ghost" type="button" aria-label="Scroll forward" onClick={() => scrollRow(584)} style={{ width: 46, height: 46, borderRadius: '50%', background: '#ffffff', border: '1px solid #d3d9e6', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Chevron /></button>
            </div>
          </div>
          <div id="tg-row" className="tg-row" style={{ display: 'flex', gap: 20, overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: 4 }}>
            {STORE.map(c => (
              <div key={c.title} className="tg-card" style={{ flex: '0 0 272px', scrollSnapAlign: 'start', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="tg-tile" style={{ width: '100%', aspectRatio: '1 / 1', background: c.bg, backgroundImage: c.image ? `url(${c.image})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 16 }} />
                <div className="tg-d" style={{ marginTop: 6, fontSize: 17, letterSpacing: '0.01em', color: NAVY }}>{c.title}</div>
                <div style={{ fontSize: 15, lineHeight: 1.5, color: BODY, minHeight: 46, flex: '1 1 auto' }}>{c.price && <strong style={{ color: NAVY }}>{c.price} </strong>}{c.text}</div>
                <a className="tg-navy tg-d" href={href(c.href)} onClick={act(c.href)} {...ext(c.href)} style={{ marginTop: 4, textAlign: 'center', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', padding: 15, background: NAVY, color: '#ffffff', borderRadius: 999, textDecoration: 'none' }}>{c.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Split banner with icon row */}
      <section id="fundraise" style={{ background: BLUE_SOFT, overflow: 'hidden' }}>
        <div className="tg-fund" style={{ display: 'grid', alignItems: 'stretch' }}>
          <div style={{ padding: 'clamp(56px, 7vw, 88px) clamp(24px, 7vw, 110px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 30 }}>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(34px, 4vw, 56px)', lineHeight: 1, letterSpacing: '-0.015em', color: NAVY }}>A fundraiser that pays every year</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '22px 14px', maxWidth: 480 }}>
              {[
                ['Sell nationwide', <g key="a"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></g>],
                ['Paid again on every renewal', <path key="b" d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4" />],
                ['No cash to collect', <g key="c"><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" /></g>],
              ].map(([t, icon]) => (
                <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
                  <span style={{ width: 68, height: 68, borderRadius: '50%', border: `2px solid ${NAVY}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icon}</svg></span>
                  <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: NAVY }}>{t}</span>
                </div>
              ))}
            </div>
            <a className="tg-navy tg-d" href={APP_URL} target="_blank" rel="noopener noreferrer" style={pill('navy')}>Start a Fundraiser</a>
          </div>
          <div className="tg-fund-art" style={{ backgroundColor: '#5f93d6', backgroundImage: 'url(/brand/studio-blue.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 'clamp(40px, 5vw, 64px) 24px 0', boxSizing: 'border-box', overflow: 'hidden' }}>
            <img src="/brand/phone-dashboard-top.webp" alt="A seller's Tailgate dashboard showing money raised and the team board" style={{ display: 'block', width: 'clamp(300px, 32vw, 470px)', maxWidth: '100%', height: 'auto' }} />
          </div>
        </div>
      </section>

      {/* 6. Who it's for */}
      <section style={{ background: '#ffffff' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px', display: 'flex', flexDirection: 'column', gap: 44 }}>
          <h2 className="tg-d" style={{ margin: 0, textAlign: 'center', fontSize: 'clamp(32px, 3.8vw, 52px)', lineHeight: 1.02, letterSpacing: '-0.015em', color: NAVY }}>Built for every team</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: 24 }}>
            {[
              ['Youth Sports', BLUE_SOFT, '/brand/teams/youth-sports.jpg'],
              ['High School Athletics', '#d3e3f8', '/brand/teams/high-school-athletics.jpg'],
              ['Greek Life', BLUE_SOFT, '/brand/teams/greek-life.jpg'],
              ['Schools and Nonprofits', '#d3e3f8', '/brand/teams/schools.jpg'],
            ].map(([t, bg, photo]) => (
              <a key={t} href={FUNDRAISE_URL} target="_blank" rel="noopener noreferrer" className="tg-card" style={{ display: 'flex', flexDirection: 'column', borderRadius: 16, overflow: 'hidden', textDecoration: 'none', background: '#f6f7fa' }}>
                <div style={{ width: '100%', aspectRatio: '1 / 1', background: bg, backgroundImage: photo ? `url(${photo})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div className="tg-d" style={{ padding: '22px 12px', textAlign: 'center', fontSize: 16, letterSpacing: '0.04em', color: NAVY }}>{t}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6b. South Carolina campus competition */}
      <section id="campus" style={{ background: BLUE_SOFT }}>
        <div className="tg-campus" style={{ maxWidth: 1120, margin: '0 auto', padding: 'clamp(64px, 8vw, 96px) 32px', display: 'grid', alignItems: 'center', gap: 'clamp(32px, 6vw, 80px)' }}>
          <a href="https://www.instagram.com/tailgate.usa/" target="_blank" rel="noopener noreferrer" style={{ justifySelf: 'center', display: 'block', width: 'min(100%, 340px)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 24px 60px rgba(16,31,107,0.25)' }}>
            <img src="/brand/posts/spring-break.jpg" alt="Tailgate post: win a free spring break trip, the top fundraising chapter wins" style={{ display: 'block', width: '100%', aspectRatio: '3 / 4', objectFit: 'cover' }} />
          </a>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: BLUE_DEEP }}>University of South Carolina</span>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(34px, 4vw, 56px)', lineHeight: 1, letterSpacing: '-0.015em', color: NAVY }}>Want to be a part of it?</h2>
            <p style={{ margin: 0, maxWidth: 520, fontSize: 18, lineHeight: 1.6, color: '#26355f' }}>Chapters at South Carolina are going head to head with Tailgate, and the top fundraising chapter wins a free spring break trip. Bring the same competition to your campus, league or school.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a className="tg-navy tg-d" href={APP_URL} target="_blank" rel="noopener noreferrer" style={pill('navy')}>Start a Fundraiser</a>
              <a className="tg-d" href="#apply" style={{ ...pill('white'), border: `2px solid ${NAVY}` }}>Become a Creator</a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Creators and application */}
      <section id="creators" style={{ background: NAVY, color: '#ffffff' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '96px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))', gap: 56, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: SKY }}>Creator program</span>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(34px, 4vw, 56px)', lineHeight: 1, letterSpacing: '-0.015em', color: '#ffffff' }}>Become a Tailgate Creator</h2>
            <p style={{ margin: 0, maxWidth: 520, fontSize: 18, lineHeight: 1.6, color: ON_NAVY }}>Partner with Tailgate to share the fundraising card families actually use. We review every application personally.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: 16 }}>
              {['Paid content partnership plus commission', 'A path to a long term ambassador role', 'Your own login to track earnings and payouts'].map(t => <span key={t} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}><Check />{t}</span>)}
            </div>
            <div className="tg-d" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', color: SKY }}>
              <span>1. Apply</span><span>2. Get approved</span><span>3. Share</span><span>4. Get paid</span>
            </div>
          </div>
          <form id="apply" onSubmit={submitApp} style={{ background: '#ffffff', borderRadius: 20, padding: 'clamp(22px, 3vw, 36px)', display: 'flex', flexDirection: 'column', gap: 16, color: '#1a1d24' }}>
            <h3 className="tg-d" style={{ margin: '0 0 2px', fontSize: 22, letterSpacing: 0, color: NAVY }}>Apply now</h3>
            {appState.done ? (
              <div role="status" style={{ background: BLUE_SOFT, color: BLUE_DEEP, borderRadius: 12, padding: '18px 16px', fontSize: 15, lineHeight: 1.5 }}><strong>Thanks, we got it.</strong> We review every application personally and will email you if it's a fit.</div>
            ) : (<>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><label htmlFor="ap-name" style={label}>Name</label><input id="ap-name" type="text" autoComplete="name" placeholder="Your name" value={app.name} onChange={e => setApp({ ...app, name: e.target.value })} style={input} /></div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><label htmlFor="ap-email" style={label}>Email</label><input id="ap-email" type="email" autoComplete="email" placeholder="you@email.com" value={app.email} onChange={e => setApp({ ...app, email: e.target.value })} style={input} /></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><label htmlFor="ap-handle" style={label}>Social handles</label><input id="ap-handle" type="text" placeholder="@yourhandle" value={app.handles} onChange={e => setApp({ ...app, handles: e.target.value })} style={input} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><label htmlFor="ap-aud" style={label}>Audience</label><select id="ap-aud" value={app.audience} onChange={e => setApp({ ...app, audience: e.target.value })} style={input}><option>Youth sports parents</option><option>Coaches and athletic directors</option><option>Greek life</option><option>Local community</option></select></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><label htmlFor="ap-why" style={label}>Why do you want to partner with Tailgate?</label><textarea id="ap-why" rows={3} placeholder="A few sentences" value={app.why} onChange={e => setApp({ ...app, why: e.target.value })} style={{ ...input, resize: 'vertical' }} /></div>
              {appState.error && <div role="alert" style={{ background: '#fbe6e6', color: '#a32626', borderRadius: 10, padding: '10px 14px', fontSize: 14 }}>{appState.error}</div>}
              <button className="tg-navy tg-d" type="submit" disabled={appState.busy} style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.08em', padding: 17, background: NAVY, color: '#ffffff', border: 'none', borderRadius: 999, cursor: 'pointer', opacity: appState.busy ? 0.7 : 1 }}>{appState.busy ? 'Sending…' : 'Submit Application'}</button>
              <p style={{ margin: 0, fontSize: 13, color: '#6b7280', textAlign: 'center' }}>Approved creators receive an email invitation to set up their login.</p>
            </>)}
          </form>
        </div>
      </section>

      {/* 8. Founder story: photo left, panel right */}
      <section id="story" style={{ background: BLUE_SOFT }}>
        <div className="tg-story" style={{ display: 'grid', alignItems: 'stretch' }}>
          <div style={{ position: 'relative', aspectRatio: '835 / 848' }}>
            <img src="/brand/sean-huffman.jpg" alt="Sean Huffman, founder of Tailgate" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
            <div className="tg-tag" style={{ position: 'absolute', zIndex: 1, right: 0, top: 64, background: '#ffffff', borderRadius: '12px 0 0 12px', padding: '12px 22px 12px 18px' }}>
              <div style={{ fontSize: 18, color: NAVY }}><strong>Sean Huffman,</strong> <em>founder</em></div>
              <a href="https://instagram.com/tailgate.usa" target="_blank" rel="noopener noreferrer" style={{ fontSize: 15, color: BODY, textDecoration: 'none' }}>@tailgate.usa</a>
            </div>
          </div>
          <div style={{ padding: '88px clamp(24px, 6vw, 96px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 22 }}>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(30px, 3.4vw, 46px)', lineHeight: 1.04, letterSpacing: '-0.015em', color: NAVY }}>Built for nonprofits</h2>
            <p style={{ margin: 0, maxWidth: 520, fontSize: 17, lineHeight: 1.65, color: '#26355f' }}>Founder Sean Huffman worked with coaches and boosters for years and saw schools struggling to raise the money their programs need.</p>
            <p style={{ margin: 0, maxWidth: 520, fontSize: 17, lineHeight: 1.65, color: '#26355f' }}>So we built Tailgate to make fundraising easier: one digital card supporters actually want, and money that goes straight to the program every year.</p>
            <a className="tg-navy tg-d" href="#story" style={{ ...pill('navy'), alignSelf: 'center' }}>Our Story</a>
          </div>
        </div>
      </section>

      {/* 9. Partner ticker */}
      <section aria-label="Programs that fundraise with Tailgate" style={{ background: NAVY, color: '#ffffff', overflow: 'hidden', borderBottom: '1px solid #2a3c93' }}>
        <div className="tg-track tg-d" style={{ display: 'flex', width: 'max-content', padding: '30px 0', fontSize: 19, letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
          {[0, 1].map(k => (
            <div key={k} aria-hidden={k === 1} style={{ display: 'flex', gap: 64, paddingRight: 64 }}>
              {['Youth Leagues', 'Booster Clubs', 'High School Athletics', 'Fraternities and Sororities', 'Schools', 'Nonprofits'].flatMap(t => [<span key={t}>{t}</span>, <span key={t + '*'} style={{ color: '#6f8fe0' }}>★</span>])}
            </div>
          ))}
        </div>
      </section>

      {/* 10. Footer: signup left, links right */}
      <footer className="tg-foot" style={{ background: NAVY, color: '#ffffff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 32px 64px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))', gap: 56, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 24, letterSpacing: '0.01em', color: '#ffffff' }}>Don't miss a thing</h2>
            <p style={{ margin: 0, maxWidth: 420, fontSize: 17, lineHeight: 1.5, color: ON_NAVY }}>Get updates on new discounts, creator openings and fundraising news.</p>
            {newsState.done ? (
              <div role="status" style={{ marginTop: 6, fontSize: 16, fontWeight: 600, color: SKY }}>You're on the list. Thanks!</div>
            ) : (
              <form onSubmit={submitNews} style={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
                <label htmlFor="tg-news" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Email address</label>
                <input id="tg-news" type="email" autoComplete="email" placeholder="Enter your email" value={news} onChange={e => setNews(e.target.value)} style={{ fontFamily: 'inherit', fontSize: 15, padding: '14px 20px', border: 'none', borderRadius: 999 }} />
                {newsState.error && <div role="alert" style={{ fontSize: 14, color: '#ffd0d0' }}>{newsState.error}</div>}
                <button className="tg-white tg-d" type="submit" disabled={newsState.busy} style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.08em', padding: 15, background: BLUE_SOFT, color: NAVY, border: 'none', borderRadius: 999, cursor: 'pointer' }}>{newsState.busy ? 'Sending…' : 'Stay in Touch'}</button>
              </form>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              <a href="https://instagram.com/tailgate.usa" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg></a>
              <a href={FACEBOOK_URL} {...ext(FACEBOOK_URL)} aria-label="Facebook" style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V7c0-.8.3-1.2 1.3-1.2H17V2.6c-.4-.1-1.4-.2-2.5-.2-2.7 0-4.3 1.6-4.3 4.4v1.7H7.5V12h2.7v9.6H14V12h2.7l.4-3.5z" /></svg></a>
              <a href={YOUTUBE_URL} {...ext(YOUTUBE_URL)} aria-label="YouTube" style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}><svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" /></svg></a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid #c9d3f2' }}>
              {[
                ['Creators', [['Become a Creator', '#creators'], ['Apply Now', '#apply'], ['Creator Login', 'login']]],
                ['Store', [['Visit Shop', '/shop']]],
                ['Company', [['Our Story', '#story'], ['Start a Fundraiser', '#fundraise'], ['Team Login', 'login']]],
                ['Support', [['FAQ', '#'], ['Contact', 'mailto:shuffman@tailgateofficial.com'], ['Privacy', '#'], ['Terms', '#']]],
              ].map(([t, links]) => (
                <details key={t} style={{ borderBottom: '1px solid #c9d3f2' }}>
                  <summary style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 10px', fontSize: 20 }}>{t}<span aria-hidden="true" style={{ fontSize: 18 }}>+</span></summary>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 10px 16px', fontSize: 15 }}>
                    {links.map(([l, h]) => <a key={l} href={href(h)} onClick={act(h)} {...ext(h)}>{l}</a>)}
                  </div>
                </details>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 13, lineHeight: 1.5, color: '#c9d3f2' }}>© 2026 Tailgate Systems Inc.<br />tailgateofficial.com</div>
              <img src="/brand/tailgate-wordmark-white.png" alt="Tailgate" style={{ height: 40, width: 'auto' }} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
