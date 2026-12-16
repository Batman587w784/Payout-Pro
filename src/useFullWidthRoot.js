import { useEffect } from 'react';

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
