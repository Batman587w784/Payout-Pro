import { useEffect } from 'react';
import { useFullWidthRoot, usePublicStyles } from '../useFullWidthRoot';

// About Tailgate: our story and open positions.

const NAVY = '#101f6b';
const BLUE_SOFT = '#e2effb';
const BLUE_DEEP = '#114e9e';
const CAREERS_EMAIL = 'shuffman@tailgateofficial.com';

const STORY = [
  ['The problem', 'Founder Sean Huffman spent years around high school sports, working with coaches and boosters. He kept seeing the same thing: programs working hard and still coming up short on the money they needed.'],
  ['Going all in', 'In 2024 Sean left WVU to build a better way to fundraise full time.'],
  ['The first cards', 'In October 2025 Tailgate sold its first discount cards: one card supporters actually want, packed with deals at the places they already go, with the money going straight to the program.'],
  ['Going digital', 'Tailgate Systems Inc. was formed in December 2025, and the card moved into Apple Wallet as a digital pass that renews every year, so groups get paid again on every renewal.'],
  ['Today', 'Tailgate works with youth leagues, high schools, Greek life chapters and nonprofits, from single teams to full campus competitions, with discounts nationwide.'],
];

const ROLES = [
  ['Sales and partnerships', 'Help schools, leagues and chapters start fundraisers, and bring local businesses onto the pass.'],
  ['Campus ambassadors', 'Represent Tailgate on your campus and help chapters run their fundraisers.'],
  ['Content and social', 'Create the reels and posts that show people how Tailgate works.'],
];

function Chevron() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>;
}

export default function About({ onHome }) {
  useFullWidthRoot();
  usePublicStyles('About · Tailgate Official');
  const home = e => { if (onHome) { e.preventDefault(); onHome(); } };

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
  }, []);

  const mail = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('Tailgate position application')}`;

  return (
    <div className="tgo" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%', background: '#ffffff' }}>
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e3e7ef' }}>
        <div className="tg-nav" style={{ maxWidth: 1320, margin: '0 auto', padding: '14px 24px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16 }}>
          <a href="/" onClick={home} className="tg-d" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', justifySelf: 'start', minHeight: 44 }}><Chevron />Back</a>
          <a href="/" onClick={home} aria-label="Tailgate Official home"><img src="/brand/tailgate-wordmark-navy.png" alt="Tailgate" style={{ height: 40, width: 'auto', display: 'block' }} /></a>
          <span />
        </div>
      </header>

      <section style={{ background: 'linear-gradient(180deg, #678df5 0%, #8fb0f2 60%, #c9e0f7 100%)', padding: 'clamp(56px, 7vw, 88px) 24px' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, color: '#ffffff' }}>
          <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em' }}>About Tailgate</span>
          <h1 className="tg-d" style={{ margin: 0, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.015em', color: '#ffffff', textShadow: '0 4px 18px rgba(8,30,90,0.25)' }}>Fundraising made easy</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: '#ffffff' }}>Tailgate is a digital discount pass that teams, schools, chapters and nonprofits sell to raise money every year.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 6 }}>
            <a className="tg-navy tg-d" href="#story" style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', padding: '16px 30px', borderRadius: 999, background: NAVY, color: '#ffffff', textDecoration: 'none' }}>Our Story</a>
            <a className="tg-white tg-d" href="#careers" style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', padding: '16px 30px', borderRadius: 999, background: '#ffffff', color: NAVY, textDecoration: 'none' }}>Apply for a Position</a>
          </div>
        </div>
      </section>

      <section id="story" style={{ background: '#ffffff', scrollMarginTop: 16 }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: 'clamp(56px, 7vw, 88px) 24px', display: 'flex', flexDirection: 'column', gap: 36 }}>
          <h2 className="tg-d" style={{ margin: 0, textAlign: 'center', fontSize: 'clamp(32px, 3.8vw, 48px)', lineHeight: 1.02, letterSpacing: '-0.015em', color: NAVY }}>Our Story</h2>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
            {STORY.map(([t, d], i) => (
              <li key={t} style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: 18 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span className="tg-d" style={{ width: 40, height: 40, borderRadius: '50%', background: NAVY, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flex: 'none' }}>{i + 1}</span>
                  {i < STORY.length - 1 && <span aria-hidden="true" style={{ width: 2, flex: '1 1 auto', background: '#c6d8fa', margin: '6px 0' }} />}
                </div>
                <div style={{ paddingBottom: i < STORY.length - 1 ? 28 : 0 }}>
                  <h3 className="tg-d" style={{ margin: '8px 0 6px', fontSize: 18, letterSpacing: '0.02em', color: NAVY }}>{t}</h3>
                  <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: '#3d424e' }}>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="careers" style={{ background: BLUE_SOFT, scrollMarginTop: 16 }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'clamp(56px, 7vw, 88px) 24px', display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <span className="tg-d" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: BLUE_DEEP }}>Join the team</span>
            <h2 className="tg-d" style={{ margin: 0, fontSize: 'clamp(32px, 3.8vw, 48px)', lineHeight: 1.02, letterSpacing: '-0.015em', color: NAVY }}>Apply for a Position</h2>
            <p style={{ margin: 0, maxWidth: 560, fontSize: 17, lineHeight: 1.6, color: '#26355f' }}>We're always looking for people who want to help groups raise more. Send us a note about yourself and the role you're interested in.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 20 }}>
            {ROLES.map(([t, d]) => (
              <div key={t} style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #d7e3f5', padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <h3 className="tg-d" style={{ margin: 0, fontSize: 18, letterSpacing: '0.02em', color: NAVY }}>{t}</h3>
                <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, color: '#3d424e', flex: '1 1 auto' }}>{d}</p>
                <a className="tg-navy tg-d" href={`mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(`Application: ${t}`)}`} style={{ marginTop: 8, alignSelf: 'flex-start', fontSize: 13, fontWeight: 800, letterSpacing: '0.06em', padding: '13px 24px', borderRadius: 999, background: NAVY, color: '#ffffff', textDecoration: 'none' }}>Apply</a>
              </div>
            ))}
          </div>
          <p style={{ margin: 0, textAlign: 'center', fontSize: 15, color: '#26355f' }}>Don't see your role? <a href={mail} style={{ color: '#1b75eb', fontWeight: 600 }}>Email us anyway</a>.</p>
        </div>
      </section>

      <footer style={{ background: NAVY, color: '#c9d3f2' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, fontSize: 13 }}>
          <span>© 2026 Tailgate Systems Inc.</span>
          <img src="/brand/tailgate-wordmark-white.png" alt="Tailgate" style={{ height: 32, width: 'auto' }} />
        </div>
      </footer>
    </div>
  );
}
