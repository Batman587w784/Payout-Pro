import { useEffect, useState, useRef } from 'react';

// The app's global CSS boxes #root to 1126px with side borders and centered text.
// Public pages (homepage, sign in) undo that while they're on screen.
export function useFullWidthRoot() {
  useEffect(() => {
    const root = document.getElementById('root');
    const prev = root ? root.getAttribute('style') : null;
    if (root) root.setAttribute('style', 'width:100%;max-width:100%;border:none;text-align:left;display:block;');
    return () => { if (root) { if (prev === null) root.removeAttribute('style'); else root.setAttribute('style', prev); } };
  }, []);
}

// Fonts and hover/animation rules from the Tailgate Official design canvas.
const PUBLIC_CSS = `
.tgo{font-family:Inter,system-ui,sans-serif;color:#1a1d24;-webkit-font-smoothing:antialiased}
.tgo a{color:#1560c9}.tgo a:hover{color:#101f6b}
.tgo h1,.tgo h2,.tgo h3{font-weight:800}
.tg-d{font-family:Montserrat,Inter,system-ui,sans-serif;font-weight:800;text-transform:uppercase}
.tg-navy{transition:background .15s ease}.tg-navy:hover{background:#0b1650 !important;color:#fff !important}
.tg-white:hover{background:#e2effb !important;color:#101f6b !important}
.tg-ghost:hover,.tg-icon:hover{background:#f6f7fa !important}
.tg-nav a{color:#101f6b;text-decoration:none}.tg-nav a:hover{color:#1560c9}
.tg-foot a{color:#c9d3f2;text-decoration:none}.tg-foot a:hover{color:#ffffff}
.tg-foot summary{list-style:none;cursor:pointer}.tg-foot summary::-webkit-details-marker{display:none}
.tg-row{scrollbar-width:none}.tg-row::-webkit-scrollbar{display:none}
.tg-card:hover .tg-tile{transform:translateY(-4px)}
.tg-tile{transition:transform .25s ease}
@keyframes tg-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes tg-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.tg-track{animation:tg-marquee 36s linear infinite}
.tg-in{animation:tg-fade .45s ease both}
.tg-arr{opacity:0;transition:opacity .2s ease}
.tg-car:hover .tg-arr,.tg-arr:focus-visible{opacity:1}
@media (hover:none){.tg-arr{opacity:1}}
.tgo button:focus-visible,.tgo a:focus-visible,.tgo input:focus-visible,.tgo select:focus-visible,.tgo textarea:focus-visible{outline:3px solid #1b75eb;outline-offset:2px}
@media (prefers-reduced-motion: reduce){.tg-track,.tg-in{animation:none}}
.tg-story{grid-template-columns:minmax(0,560px) minmax(0,1fr)}
.tg-fund{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.tg-fund-art{border-radius:240px 0 0 240px}
.tg-drop{position:relative}
@media (max-width:600px){.tg-arr{display:none !important}.tg-login-posts img:nth-child(n+2){display:none}.tg-login-posts img{width:84px !important}}
.tg-drop>button{font:inherit;letter-spacing:inherit;color:#101f6b;background:none;border:none;padding:0;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:44px}
.tg-drop-menu{display:none;position:absolute;left:-14px;top:100%;z-index:20;min-width:220px;flex-direction:column;background:#fff;border-radius:14px;padding:8px;box-shadow:0 14px 34px rgba(16,31,107,.16);border:1px solid #e3e7ef}
.tg-drop:hover .tg-drop-menu,.tg-drop:focus-within .tg-drop-menu,.tg-drop-menu.open{display:flex}
.tg-drop-menu a{padding:12px 14px;border-radius:10px;white-space:nowrap}
.tg-drop-menu a:hover{background:#e2effb}
.tg-reels{position:relative;min-height:max(440px,36vw);background:#7f8cf3 url(/brand/studio-purple.jpg) center/cover;overflow:hidden;display:flex;align-items:center}
.tg-reels-text{position:relative;z-index:1;width:100%;max-width:1320px;margin:0 auto;padding:72px clamp(24px,7vw,96px) 84px;box-sizing:border-box;display:flex;flex-direction:column;gap:22px}
.tg-reels-text>*{max-width:min(560px,48vw)}
.tg-reel-row{position:absolute;top:0;bottom:0;right:clamp(24px,7vw,110px);display:flex;gap:16px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 88%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 88%,transparent 100%)}
.tg-reel-col{flex:none;width:clamp(140px,12.5vw,210px);overflow:hidden}
.tg-reel-col:nth-child(2){margin-top:-80px}
.tg-reel-track{display:flex;flex-direction:column;animation:tgUp 40s linear infinite}
.tg-reel-track img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:16px;margin-bottom:16px;box-shadow:0 14px 34px rgba(40,30,120,.3)}
.tg-reels:hover .tg-reel-track{animation-play-state:paused}
@keyframes tgUp{from{transform:translateY(0)}to{transform:translateY(-50%)}}
@keyframes tgDown{from{transform:translateY(-50%)}to{transform:translateY(0)}}
.tg-down{animation-name:tgDown}
@media (prefers-reduced-motion:reduce){.tg-reel-track{animation:none}}
@media (max-width:860px){.tg-fund{grid-template-columns:1fr}.tg-fund-art{border-radius:40px 40px 0 0;margin:0 16px}.tg-reels{flex-direction:column;align-items:stretch}.tg-reels-text{padding:48px 24px 24px}.tg-reels-text>*{max-width:100%}.tg-reel-row{position:relative;right:auto;height:240px;justify-content:center;margin-bottom:52px}.tg-reel-col{width:30%}}
.tg-art{background-size:cover,100% 100%;background-position:center,center;background-repeat:no-repeat}
.tg-art-fade{display:none}
@media (max-width:860px){.tg-art{background-size:auto 100%,100% 100%;background-position:12% center,center}.tg-art-fade{display:none;position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,#6f93f3 0,#6f93f3 14.5%,rgba(111,147,243,0) 22%,rgba(168,198,240,0) 78%,#a8c6f0 85.5%,#a8c6f0 100%)}}
@media (max-width:860px){.tg-story{grid-template-columns:1fr}.tg-tag{top:auto !important;bottom:20px}.tg-head{grid-template-columns:1fr !important;justify-items:center}.tg-head>div{justify-content:center !important}.tg-arrow{display:none !important}}
`;

export function usePublicStyles(title) {
  useEffect(() => {
    if (title) document.title = title;
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800;900&display=swap';
    const css = document.createElement('style');
    css.textContent = PUBLIC_CSS;
    document.head.appendChild(font);
    document.head.appendChild(css);
    return () => { font.remove(); css.remove(); };
  }, [title]);
}

// A slide index that advances on its own. Picking a slide by hand restarts the timer.
export function useRotator(count, ms) {
  const [i, setI] = useState(0);
  const timer = useRef(null);
  const start = () => {
    clearInterval(timer.current);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer.current = setInterval(() => setI(p => (p + 1) % count), ms);
  };
  useEffect(() => { start(); return () => clearInterval(timer.current); }, [count, ms]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = n => { setI(((n % count) + count) % count); start(); };
  return [i, go];
}
