import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useFullWidthRoot, usePublicStyles, useRotator } from '../useFullWidthRoot';

// Team login, built from the "Team login" page of the Tailgate Official design.

const NAVY = '#101f6b';
const BLUE_SOFT = '#e2effb';
const BODY = '#3d424e';

const SLIDES = [
  { kind: 'art', art: '/brand/season-of-giving.jpg', label: 'Season of Giving: nationwide discounts are now available at Tailgate' },
  { kind: 'creator', eyebrow: 'Creator program', title: 'Become a Tailgate Creator', href: '/#apply', posts: ['sorority', 'south-carolina', 'they-tap'] },
  { kind: 'plain', bg: NAVY, eyebrow: 'Tailgate Portal', eyebrowColor: '#9fc2f5', title: 'Calls, deals and payouts in one place', light: true },
];

function Chevron({ dir = 'right' }) {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>;
}

export default function Login({ onHome }) {
  useFullWidthRoot();
  usePublicStyles('Team login · Tailgate Official');
  const [s, goS] = useRotator(SLIDES.length, 5000);
  const [mode, setMode] = useState('signin'); // signin | signup | reset
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const home = e => { if (onHome) { e.preventDefault(); onHome(); } };
  const swap = m => { setMode(m); setError(''); setSuccess(''); };

  const submit = async e => {
    e.preventDefault();
    setError(''); setSuccess('');
    const em = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(em)) { setError('Enter a valid email.'); return; }
    if (mode === 'signup' && !name.trim()) { setError('Add your full name.'); return; }
    if (mode === 'signup' && password.length < 10) { setError('Use at least 10 characters for your password.'); return; }
    if (mode === 'signin' && !password) { setError('Enter your password.'); return; }
    setBusy(true);
    if (mode === 'reset') {
      const { error } = await supabase.auth.resetPasswordForEmail(em, { redirectTo: `${window.location.origin}/portal` });
      if (error) setError(error.message);
      else setSuccess('If that email has an account, a reset link is on its way. Check your inbox and spam.');
    } else if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({ email: em, password });
      if (error) setError(error.message === 'Invalid login credentials' ? 'That email and password don’t match. Try again or reset your password.' : error.message);
    } else {
      const { error } = await supabase.auth.signUp({ email: em, password, options: { emailRedirectTo: `${window.location.origin}/portal`, data: { full_name: name.trim().slice(0, 120) } } });
      if (error) setError(error.message);
      else setSuccess('Check your email to confirm your account. Once your manager adds you to the team, your earnings will show up here.');
    }
    setBusy(false);
  };

  const input = { fontFamily: 'inherit', fontSize: 15, padding: '13px 14px', border: '1px solid #c3cbdb', borderRadius: 10, background: '#ffffff', color: '#1a1d24', width: '100%', boxSizing: 'border-box' };
  const field = { display: 'flex', flexDirection: 'column', gap: 6 };
  const label = { fontSize: 14, fontWeight: 600 };
  const S = SLIDES[s];

  return (
    <div className="tgo" style={{ minHeight: '100vh', background: '#f6f7fa', display: 'flex', flexDirection: 'column', width: '100%' }}>

      {/* Header: back link left, logo centered */}
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e3e7ef' }}>
        <div className="tg-nav" style={{ maxWidth: 1320, margin: '0 auto', padding: '14px 24px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16 }}>
          <a href="/" onClick={home} className="tg-d" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', justifySelf: 'start', minHeight: 44 }}><Chevron dir="left" />Back</a>
          <a href="/" onClick={home} aria-label="Tailgate Official home"><img src="/brand/tailgate-wordmark-navy.png" alt="Tailgate" style={{ height: 40, width: 'auto', display: 'block' }} /></a>
          <span />
        </div>
      </header>

      <main style={{ flex: '1 0 auto', padding: '32px 16px 72px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>

        {/* Banner carousel */}
        <section className="tg-car" aria-roledescription="carousel" aria-label="Tailgate news" style={{ position: 'relative', width: '100%', maxWidth: 920, borderRadius: 20, overflow: 'hidden' }}>
          {S.kind === 'art' ? (
            <div key={s} className="tg-in" role="img" aria-label={S.label} style={{ minHeight: 'clamp(300px, 38vw, 380px)', backgroundColor: '#8fb0f2', backgroundImage: `url(${S.art})`, backgroundSize: 'cover', backgroundPosition: '18% 40%' }} />
          ) : S.kind === 'creator' ? (
            <a key={s} className="tg-in tg-login-creator" href={S.href} style={{ minHeight: 'clamp(300px, 38vw, 380px)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, padding: '28px clamp(24px, 6vw, 56px) 40px', background: '#7f8cf3 url(/brand/studio-purple.jpg) center/cover', color: '#ffffff', textDecoration: 'none', overflow: 'hidden' }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="tg-d" style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.16em' }}>{S.eyebrow}</span>
                <span className="tg-d" style={{ fontSize: 'clamp(26px, 4vw, 40px)', lineHeight: 1.02, letterSpacing: '-0.01em', maxWidth: 360, textShadow: '0 3px 14px rgba(40,30,120,0.3)' }}>{S.title}</span>
              </span>
              <span className="tg-login-posts" aria-hidden="true" style={{ display: 'flex', gap: 10, flex: 'none' }}>
                {S.posts.map((n, i) => <img key={n} src={`/brand/posts/${n}.jpg`} alt="" style={{ width: 'clamp(84px, 11vw, 120px)', aspectRatio: '3 / 4', objectFit: 'cover', borderRadius: 12, boxShadow: '0 10px 24px rgba(40,30,120,0.3)', transform: `translateY(${i % 2 ? 14 : -10}px)` }} />)}
              </span>
            </a>
          ) : (
            <div key={s} className="tg-in" style={{ position: 'relative', overflow: 'hidden', minHeight: 'clamp(300px, 38vw, 380px)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10, padding: '36px clamp(24px, 6vw, 56px) 44px', background: S.bg, color: S.light ? '#ffffff' : NAVY }}>
              <img src="/brand/tailgate-logo-white.png" alt="" aria-hidden="true" style={{ position: 'absolute', right: 'clamp(16px, 4vw, 40px)', bottom: 28, width: 'clamp(110px, 18vw, 170px)', height: 'auto', opacity: 0.9 }} />
              <span className="tg-d" style={{ position: 'relative', fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', color: S.eyebrowColor }}>{S.eyebrow}</span>
              <div className="tg-d" style={{ position: 'relative', fontSize: 'clamp(26px, 4vw, 44px)', lineHeight: 1.02, letterSpacing: '-0.01em', maxWidth: 540 }}>{S.title}</div>
            </div>
          )}
          <button className="tg-arr" type="button" aria-label="Previous slide" onClick={() => goS(s - 1)} style={{ position: 'absolute', left: 12, top: '50%', marginTop: -20, width: 40, height: 40, borderRadius: '50%', background: '#ffffff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(16,31,107,0.18)' }}><Chevron dir="left" /></button>
          <button className="tg-arr" type="button" aria-label="Next slide" onClick={() => goS(s + 1)} style={{ position: 'absolute', right: 12, top: '50%', marginTop: -20, width: 40, height: 40, borderRadius: '50%', background: '#ffffff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(16,31,107,0.18)' }}><Chevron /></button>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 4, display: 'flex', justifyContent: 'center' }}>
            {SLIDES.map((_, i) => (
              <button key={i} type="button" aria-label={`Show slide ${i + 1}`} aria-current={i === s} onClick={() => goS(i)} style={{ width: 32, height: 32, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ display: 'block', height: 8, borderRadius: 999, border: `1px solid ${NAVY}`, width: i === s ? 22 : 8, background: i === s ? '#ffffff' : 'rgba(255,255,255,0.4)', transition: 'width .2s ease' }} />
              </button>
            ))}
          </div>
        </section>

        {/* Heading */}
        <div style={{ textAlign: 'center', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h1 className="tg-d" style={{ margin: 0, fontSize: 'clamp(30px, 4vw, 42px)', lineHeight: 1, letterSpacing: '-0.01em', color: NAVY }}>Team login</h1>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: BODY }}>For the Tailgate team. Log in to the Tailgate Portal for your calls, deals and payouts.</p>
        </div>

        {/* Card */}
        <form onSubmit={submit} noValidate style={{ width: '100%', maxWidth: 440, background: '#ffffff', borderRadius: 20, border: '1px solid #e3e7ef', padding: 'clamp(22px, 4vw, 32px)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16, boxShadow: 'rgba(16,31,107,0.05) 0 2px 6px, rgba(16,31,107,0.09) 0 6px 16px' }}>
          {mode === 'reset' ? (
            <div>
              <div className="tg-d" style={{ fontSize: 18, color: NAVY }}>Reset your password</div>
              <div style={{ fontSize: 14, color: '#6b7280', marginTop: 6 }}>Enter your email and we’ll send a link to set a new password.</div>
            </div>
          ) : (
            <div role="tablist" aria-label="Sign in or create account" style={{ display: 'flex', gap: 4, padding: 4, background: '#f4f6f9', borderRadius: 999 }}>
              {[['signin', 'Sign in'], ['signup', 'Create account']].map(([m, t]) => (
                <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => swap(m)} style={{ flex: 1, minHeight: 44, border: 'none', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, background: mode === m ? NAVY : 'transparent', color: mode === m ? '#ffffff' : BODY }}>{t}</button>
              ))}
            </div>
          )}

          {mode === 'signup' && (
            <div style={field}><label htmlFor="lg-name" style={label}>Full name</label><input id="lg-name" type="text" autoComplete="name" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} style={input} /></div>
          )}
          <div style={field}><label htmlFor="lg-email" style={label}>{mode === 'signup' ? 'Work email' : 'Email'}</label><input id="lg-email" type="email" autoComplete="email" placeholder="you@tailgateofficial.com" value={email} onChange={e => setEmail(e.target.value)} style={input} /></div>
          {mode !== 'reset' && (
            <div style={field}>
              <label htmlFor="lg-pass" style={label}>{mode === 'signup' ? 'Create a password' : 'Password'}</label>
              <input id="lg-pass" type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder={mode === 'signup' ? 'At least 10 characters' : ''} value={password} onChange={e => setPassword(e.target.value)} style={input} />
            </div>
          )}
          {mode === 'signin' && (
            <button type="button" onClick={() => swap('reset')} style={{ alignSelf: 'flex-end', marginTop: -6, background: 'none', border: 'none', padding: '6px 0', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, fontWeight: 500, color: '#1560c9' }}>Forgot your password?</button>
          )}

          {error && <div role="alert" style={{ background: '#fbe6e6', color: '#a32626', borderRadius: 10, padding: '10px 14px', fontSize: 14 }}>{error}</div>}
          {success && <div role="status" style={{ background: BLUE_SOFT, color: '#114e9e', borderRadius: 10, padding: '10px 14px', fontSize: 14 }}>{success}</div>}

          <button className="tg-navy" type="submit" disabled={busy} style={{ minHeight: 50, border: 'none', borderRadius: 999, background: NAVY, color: '#ffffff', fontFamily: 'inherit', fontSize: 15, fontWeight: 700, cursor: 'pointer', opacity: busy ? 0.7 : 1 }}>
            {busy ? 'Please wait…' : mode === 'reset' ? 'Send reset link' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>

          {mode === 'reset' && <button type="button" onClick={() => swap('signin')} style={{ background: 'none', border: 'none', padding: 6, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, color: BODY }}>Back to sign in</button>}
          {mode === 'signup' && <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: '#6b7280', textAlign: 'center' }}>Accounts are for current Tailgate employees. Use the email your manager has on file.</p>}
        </form>

        <p style={{ margin: 0, fontSize: 15, color: BODY, textAlign: 'center' }}>Not on the team? <a href="/" onClick={home} style={{ fontWeight: 600 }}>Visit the Tailgate Official homepage</a></p>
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
