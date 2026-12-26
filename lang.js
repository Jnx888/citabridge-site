// Offers the other language when the browser prefers it, and remembers the choice on this device. Nothing is sent anywhere.
// A first visit is never redirected: Google asks sites not to, and a visitor may want the page they opened.
(() => {
  const here = document.documentElement.lang, link = document.querySelector('a.lang'), offer = document.querySelector('.offer'), to = link.hreflang;
  const keep = (v) => { try { localStorage.setItem('lang', v); } catch { /* private browsing */ } };
  let saved = null; try { saved = localStorage.getItem('lang'); } catch { /* private browsing */ }
  link.addEventListener('click', () => keep(to));
  if (saved === 'en' && location.pathname === '/') { location.replace('/en/'); return; } // the main address opens in the language chosen before
  if (saved || !offer) return;
  const first = navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find((l) => l === 'es' || l === 'en') ?? 'en';
  if (first !== to || here === to) return;
  offer.hidden = false;
  offer.querySelector('a').addEventListener('click', () => keep(to));
  offer.querySelector('button').addEventListener('click', () => { keep(here); offer.hidden = true; });
})();
