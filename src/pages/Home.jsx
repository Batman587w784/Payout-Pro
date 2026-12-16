import { useEffect } from 'react';
import { useFullWidthRoot } from '../useFullWidthRoot';

// Public homepage for tailgateofficial.com. Every "Get Started" button opens the
// sign in / create account page through onGetStarted.

const NAVY = '#101f6b';
const NAVY_2 = '#1d2f85';
const BLUE = '#1b75eb';
const BLUE_DEEP = '#114e9e';
const BLUE_SOFT = '#e2effb';
const PAGE = '#f6f7fa';
const INK = '#1a1d24';
const BODY = '#3d424e';
const MUTED = '#6b7280';
const LINE = '#e3e7ef';
const ON_NAVY = '#c9d3f2';
const SHADOW = 'rgba(16,31,107,0.05) 0 2px 6px, rgba(16,31,107,0.09) 0 6px 16px';

const wrap = { maxWidth: 1200, margin: '0 auto', padding: '0 24px' };
const h2 = { margin: 0, fontWeight: 800, letterSpacing: '-0.03em', color: NAVY, lineHeight: 1.05 };
const eyebrow = { alignSelf: 'flex-start', background: BLUE_SOFT, color: BLUE_DEEP, fontWeight: 700, fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '8px 14px', borderRadius: 999 };

function Check() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
  );
}

function GetStarted({ onClick, size = 'md', light = false, label = 'Get Started' }) {
  const pad = size === 'lg' ? '16px 28px' : '12px 20px';
  return (
    <button type="button" className={light ? 'tg-btn-light' : 'tg-btn'} onClick={onClick}
      style={{ fontFamily: 'inherit', fontWeight: 600, fontSize: size === 'lg' ? 16 : 15, padding: pad, background: light ? '#ffffff' : NAVY, color: light ? NAVY : '#ffffff', border: 'none', borderRadius: 10, cursor: 'pointer', minHeight: 44 }}>
      {label}
    </button>
  );
}

export default function Home({ onGetStarted }) {
  useFullWidthRoot();
  useEffect(() => {
    document.title = 'Tailgate Official';
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(font);
    const css = document.createElement('style');
    css.textContent = `
      .tg-home a{color:${BLUE}} .tg-home a:hover{color:#1560c9}
      .tg-nav a{color:${INK};text-decoration:none} .tg-nav a:hover{color:${BLUE}}
      .tg-foot a{color:${ON_NAVY};text-decoration:none} .tg-foot a:hover{color:#fff}
      .tg-btn:hover{background:#0b1650 !important} .tg-btn-light:hover{background:${BLUE_SOFT} !important}
      .tg-btn:focus-visible,.tg-btn-light:focus-visible{outline:3px solid ${BLUE};outline-offset:2px}
      @media (max-width:720px){ .tg-navlinks{display:none !important} .tg-hero-visual{min-height:480px !important} }
    `;
    document.head.appendChild(css);
    return () => { font.remove(); css.remove(); };
  }, []);

  return (
    <div className="tg-home" style={{ fontFamily: 'Inter, system-ui, sans-serif', color: INK, background: '#ffffff', width: '100%' }}>

      <div style={{ background: NAVY, color: '#ffffff', fontSize: 14, fontWeight: 500, padding: '10px 16px', textAlign: 'center' }}>
        Season of Giving: the Tailgate Pass now has discounts nationwide
      </div>

      <header style={{ borderBottom: `1px solid ${LINE}`, background: '#ffffff' }}>
        <nav className="tg-nav" aria-label="Main" style={{ ...wrap, paddingTop: 14, paddingBottom: 14, display: 'flex', alignItems: 'center', gap: 32 }}>
          <a href="/" aria-label="Tailgate Official home" style={{ display: 'flex' }}>
            <img src="/brand/tailgate-logo-navy.png" alt="Tailgate" style={{ height: 44, width: 'auto' }} />
          </a>
          <div className="tg-navlinks" style={{ display: 'flex', gap: 28, fontSize: 16, fontWeight: 500, flex: 1 }}>
            <a href="#how">Fundraise</a>
            <a href="#discounts">Discounts</a>
            <a href="#shop">Merch</a>
            <a href="#creators">Creators</a>
            <a href="#story">Our Story</a>
          </div>
          <div style={{ marginLeft: 'auto' }}><GetStarted onClick={onGetStarted} /></div>
        </nav>
      </header>

      <section style={{ background: PAGE, overflow: 'hidden' }}>
        <div style={{ ...wrap, paddingTop: 72, paddingBottom: 80, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span style={eyebrow}>Holiday 2026</span>
            <h1 style={{ margin: 0, fontWeight: 800, fontSize: 'clamp(46px, 5.6vw, 76px)', lineHeight: 1, letterSpacing: '-0.035em', color: NAVY }}>The Season<br />of Giving</h1>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: BODY, maxWidth: 500 }}>
              A digital discount card that lives in Apple Wallet. Get the $25 Local Pass for the spots near you, or the $50 Tailgate Pass for discounts nationwide. The money goes straight to the program you support.
            </p>
            <div><GetStarted onClick={onGetStarted} size="lg" /></div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', fontSize: 15, color: BODY, fontWeight: 500 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Check />Renews yearly</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Check />Lives in Apple Wallet</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Check />Money goes to your team</span>
            </div>
          </div>

          <div className="tg-hero-visual" style={{ position: 'relative', minHeight: 560, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div aria-hidden="true" style={{ position: 'absolute', width: 440, height: 440, maxWidth: '90%', aspectRatio: '1', borderRadius: '50%', background: BLUE_SOFT }} />
            <div style={{ position: 'relative', width: 270, height: 548, borderRadius: 44, background: INK, padding: 12, boxShadow: '0 30px 60px rgba(16,31,107,0.22)' }}>
              <div style={{ width: '100%', height: '100%', borderRadius: 34, background: '#f4f6f9', padding: '22px 16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontWeight: 700, fontSize: 22 }}>Wallet</div>
                <div style={{ background: NAVY, borderRadius: 16, padding: 18, color: '#ffffff', display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <img src="/brand/tailgate-logo-white.png" alt="" style={{ height: 30, width: 'auto' }} />
                    <span style={{ fontSize: 11, fontWeight: 700, background: BLUE, padding: '4px 8px', borderRadius: 999 }}>2026</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#a9b8ec' }}>Supporting</div>
                    <div style={{ fontSize: 17, fontWeight: 700 }}>Your Team Name</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#a9b8ec' }}><span>Member card</span><span>Renews yearly</span></div>
                </div>
                <div style={{ background: '#ffffff', borderRadius: 14, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: MUTED, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Your discounts</div>
                  {[['Local eats', 'Active'], ['Coffee & treats', 'Active'], ['Nationwide brands', 'New']].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}><span>{k}</span><span style={{ color: BLUE_DEEP, fontWeight: 700 }}>{v}</span></div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ position: 'absolute', top: 24, right: 0, background: '#ffffff', borderRadius: 16, padding: '12px 16px', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>Now nationwide</div><div style={{ fontSize: 12, color: MUTED }}>With the Tailgate Pass</div></div>
            </div>
            <div style={{ position: 'absolute', bottom: 36, left: 0, background: '#ffffff', borderRadius: 16, padding: '12px 16px', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z" /></svg>
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>Give a card</div><div style={{ fontSize: 12, color: MUTED }}>The gift that funds a team</div></div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: BLUE_SOFT, color: NAVY }}>
        <div style={{ ...wrap, paddingTop: 22, paddingBottom: 22, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px 24px', fontWeight: 700, fontSize: 19 }}>
          {['Greek Life', 'Youth Sports', 'High School Athletics', 'Schools', 'Nonprofits'].map((t, i) => (
            <span key={t} style={{ display: 'inline-flex', gap: 24 }}>{i > 0 && <span aria-hidden="true" style={{ color: BLUE }}>✦</span>}{t}</span>
          ))}
        </div>
      </section>

      <section id="how" style={{ ...wrap, paddingTop: 96, paddingBottom: 40 }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 48px' }}>
          <h2 style={{ ...h2, fontSize: 44, marginBottom: 12 }}>Fundraising, made easy</h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: BODY }}>No boxes of candy bars or coupon books. Your supporters get a card they'll actually use, and your program keeps the money.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {[
            ['Sign up your group', "Tell us about your team, chapter or school and we'll set up your fundraiser page."],
            ['Share your link', 'Supporters buy a pass in seconds and it drops right into their Apple Wallet.'],
            ['Get paid', 'The money goes straight to your program, and the pass renews every year.'],
          ].map(([t, d], i) => (
            <div key={t} style={{ background: PAGE, border: `1px solid ${LINE}`, borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ width: 48, height: 48, borderRadius: '50%', background: NAVY, color: '#ffffff', fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
              <h3 style={{ margin: 0, fontSize: 21, fontWeight: 600 }}>{t}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: BODY }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="shop" style={{ ...wrap, paddingTop: 64, paddingBottom: 96 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 32 }}>
          <h2 style={{ ...h2, fontSize: 44 }}>Shop Tailgate</h2>
          <span style={{ fontSize: 15, color: MUTED, fontWeight: 500 }}>Merch drops soon</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {[
            ['The Tailgate Card', '$25 Local Pass or $50 Tailgate Pass', true],
            ['Season of Giving Hoodie', 'Coming soon', false],
            ['Tailgate Dad Hat', 'Coming soon', false],
            ['Team Spirit Tee', 'Coming soon', false],
          ].map(([name, sub, live]) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ width: '100%', aspectRatio: '1 / 1', background: live ? NAVY : '#f4f6f9', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={live ? '/brand/tailgate-logo-white.png' : '/brand/tailgate-logo-navy.png'} alt="" style={{ width: '50%', height: 'auto', opacity: live ? 1 : 0.35 }} />
              </div>
              <span style={{ alignSelf: 'flex-start', fontSize: 12, fontWeight: 700, color: live ? '#ffffff' : BLUE_DEEP, background: live ? NAVY : BLUE_SOFT, padding: '4px 10px', borderRadius: 999 }}>{live ? 'Available now' : 'Coming soon'}</span>
              <div style={{ fontWeight: 600, fontSize: 18 }}>{name}</div>
              <div style={{ fontSize: 15, color: MUTED }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="discounts" style={{ background: NAVY, color: '#ffffff' }}>
        <div style={{ ...wrap, paddingTop: 80, paddingBottom: 80, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 style={{ ...h2, color: '#ffffff', fontSize: 48 }}>Local favorites.<br />Now nationwide.</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: ON_NAVY }}>The Local Pass covers the spots in your hometown. The Tailgate Pass comes with you on the road, with discounts across the country.</p>
            <div><GetStarted onClick={onGetStarted} light /></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
            {[
              ['Renews yearly', 'A fresh card every season, the same easy ask.'],
              ['Always in your pocket', 'It lives in Apple Wallet. Nothing to print or lose.'],
              ['Straight to the program', 'Supporters know exactly where their money goes.'],
              ['Great gift', 'Give a card this holiday and fund a team at the same time.'],
            ].map(([t, d]) => (
              <div key={t} style={{ background: NAVY_2, borderRadius: 16, padding: 24 }}>
                <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 6 }}>{t}</div>
                <div style={{ fontSize: 15, lineHeight: 1.5, color: ON_NAVY }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="creators" style={{ ...wrap, paddingTop: 96, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 56, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={eyebrow}>Tailgate Creators</span>
          <h2 style={{ ...h2, fontSize: 48 }}>Become a Tailgate Creator</h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, color: BODY }}>Love youth sports, Greek life or your local community? Partner with us, share Tailgate with your audience, and earn on every card you help sell.</p>
          {[
            ['Paid partnership plus commission', 'Get paid for content and earn on every sale you drive.'],
            ['Grow into an ambassador', 'Start with a campaign and build a long term relationship with us.'],
            ['Your own payout dashboard', "Sign in anytime to see what you've earned and when you get paid."],
          ].map(([t, d]) => (
            <div key={t} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span style={{ flex: 'none', width: 36, height: 36, borderRadius: 10, background: BLUE_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check /></span>
              <div><div style={{ fontWeight: 600, fontSize: 17 }}>{t}</div><div style={{ fontSize: 15, color: BODY, lineHeight: 1.5 }}>{d}</div></div>
            </div>
          ))}
          <div><GetStarted onClick={onGetStarted} size="lg" /></div>
        </div>

        <div style={{ background: PAGE, borderRadius: 24, padding: 'clamp(16px, 4vw, 32px)' }}>
          <div style={{ background: '#ffffff', border: `1px solid ${LINE}`, borderRadius: 16, padding: 24, boxShadow: SHADOW, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <img src="/brand/tailgate-logo-navy.png" alt="" style={{ height: 28, width: 'auto' }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: MUTED, background: '#f4f6f9', padding: '5px 10px', borderRadius: 999 }}>Sample data</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))', gap: 10 }}>
              {[['This period', '$420.00', NAVY], ['Pending', '$135.00', BLUE], ['Next payout', 'Fri', NAVY]].map(([k, v, c]) => (
                <div key={k} style={{ background: PAGE, borderRadius: 12, padding: 14 }}><div style={{ fontSize: 12, color: MUTED }}>{k}</div><div style={{ fontSize: 19, fontWeight: 700, color: c, whiteSpace: 'nowrap' }}>{v}</div></div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: MUTED, marginBottom: 6 }}><span>Goal this month</span><span style={{ color: BLUE_DEEP, fontWeight: 600 }}>72%</span></div>
              <div style={{ height: 8, background: '#e9edf3', borderRadius: 999 }}><div style={{ width: '72%', height: '100%', background: BLUE, borderRadius: 999 }} /></div>
            </div>
            <div>
              {[['Content partnership', 'Paid', BLUE_DEEP], ['Card sales commission', 'Pending', '#9a5b00'], ['Season of Giving bonus', 'Pending', '#9a5b00']].map(([k, v, c], i) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: i < 2 ? `1px solid ${LINE}` : 'none', fontSize: 14 }}><span>{k}</span><span style={{ fontWeight: 600, color: c }}>{v}</span></div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(70px, 1fr))', gap: 8, marginTop: 22, textAlign: 'center', fontSize: 13, fontWeight: 600, color: NAVY }}>
            <div>1. Apply</div><div>2. Get approved</div><div>3. Share</div><div>4. Get paid</div>
          </div>
        </div>
      </section>

      <section id="story" style={{ background: PAGE }}>
        <div style={{ ...wrap, paddingTop: 88, paddingBottom: 88, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 48, alignItems: 'center' }}>
          <div style={{ width: '100%', aspectRatio: '4 / 3', background: NAVY, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="/brand/tailgate-logo-white.png" alt="" style={{ width: '55%', height: 'auto' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={{ ...h2, fontSize: 42 }}>Built in West Virginia</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: BODY }}>Tailgate started in Bridgeport with a simple idea: fundraising should help local businesses, reward supporters, and put real money back into the programs that need it.</p>
          </div>
        </div>
      </section>

      <section style={{ ...wrap, paddingTop: 80, paddingBottom: 80, textAlign: 'center' }}>
        <h2 style={{ ...h2, fontSize: 38, marginBottom: 10 }}>Ready to get going?</h2>
        <p style={{ margin: '0 0 24px', fontSize: 17, color: BODY }}>Sign in or create your account to see your payouts.</p>
        <GetStarted onClick={onGetStarted} size="lg" />
      </section>

      <footer className="tg-foot" style={{ background: NAVY, color: '#ffffff' }}>
        <div style={{ ...wrap, paddingTop: 56, paddingBottom: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <img src="/brand/tailgate-logo-white.png" alt="Tailgate" style={{ height: 44, width: 'auto', alignSelf: 'flex-start' }} />
            <span style={{ fontSize: 14, color: ON_NAVY, lineHeight: 1.5 }}>Fundraising that gives back to your team and your town.</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15 }}><span style={{ fontWeight: 600 }}>Fundraise</span><a href="https://www.jointailgate.com">Start a fundraiser</a><a href="#discounts">Discounts</a></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15 }}><span style={{ fontWeight: 600 }}>Team</span><a href="#creators">Become a Creator</a><a href="/login">Sign in</a><a href="#story">Our Story</a></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15 }}><span style={{ fontWeight: 600 }}>Support</span><a href="mailto:shuffman@tailgateofficial.com">Contact us</a></div>
        </div>
        <div style={{ ...wrap, paddingTop: 18, paddingBottom: 28, borderTop: '1px solid #2a3c93', fontSize: 13, color: ON_NAVY }}>© 2026 Tailgate Systems Inc. · Bridgeport, West Virginia</div>
      </footer>
    </div>
  );
}
