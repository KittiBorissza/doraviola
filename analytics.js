/* GA4: Basic Consent Mode; no third-party tag until explicit opt-in.
   Only non-sensitive public pages are measured. No advertising or automatic interaction tracking. */
(() => {
  'use strict';
  const ID = 'G-DDYTJ749ML';
  const KEY = 'dv-analytics-v1';
  const safe = new Set(['/', '/index.html', '/rolam.html', '/zene-es-szinpad.html', '/esemenyek.html', '/kapcsolat.html']);
  const eligible = location.protocol === 'https:' && location.hostname === 'doraviola.hu' && safe.has(location.pathname) && !location.search && !location.hash;
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const write = v => { try { localStorage.setItem(KEY,v); } catch {} };
  let loaded = false;
  const start = () => {
    if (!eligible || loaded || read() !== 'yes') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    const g = window.gtag;
    const denied = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};
    g('consent','default',denied);
    g('consent','update',{...denied,analytics_storage:'granted'});
    g('js',new Date());
    const page_location = 'https://doraviola.hu' + (location.pathname === '/index.html' ? '/' : location.pathname);
    let page_referrer = '';
    try {const u = new URL(document.referrer); if (u.origin !== location.origin && ['http:','https:'].includes(u.protocol)) page_referrer = u.origin + '/';} catch {}
    g('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location,page_referrer,page_title:document.title});
    g('event','page_view',{page_location,page_referrer,page_title:document.title});
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(tag);
    document.addEventListener('click', e => {
      if (read() !== 'yes') return;
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (/^(mailto:|tel:)/i.test(href) || /(?:^|\/)kapcsolat\.html(?:$|#)/.test(href) || /\.vcf$/i.test(href)) {
        g('event','contact_click',{page_location,page_referrer});
      }
    });
  };
  const clean = () => {
    window['ga-disable-'+ID] = true;
    if(window.gtag) window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    for (const item of document.cookie.split(';')) {
      const n = item.split('=')[0].trim();
      if (/^_ga(?:_|$)/.test(n)) for (const domain of ['', ';domain=doraviola.hu', ';domain=.doraviola.hu']) document.cookie=n+'=; Max-Age=0; Path=/'+domain+'; SameSite=Lax; Secure';
    }
    if (loaded) location.reload();
  };
  const ui = document.createElement('section');
  ui.id = 'dv-consent';
  ui.setAttribute('aria-label','Látogatottsági mérés beállítása');
  ui.hidden = true;
  ui.innerHTML = '<div><strong>Látogatottsági mérés</strong><p>A nyilvános művészeti és bemutatkozó oldalak látogatottságát, valamint a kapcsolatfelvételi kattintásokat a Google Analytics segítségével mérhetjük, ha engedélyezed. A terápiás és várandóssággal kapcsolatos szolgáltatásoldalakon nem fut mérés. Nincs hirdetési követés. A döntésed később módosíthatod a láblécben. <a href="https://policies.google.com/privacy?hl=hu" target="_blank" rel="noopener noreferrer">A Google adatkezelése</a>.</p></div><div class="dv-consent-actions"><button type="button" data-choice="no">Nem kérem</button><button type="button" data-choice="yes">Engedélyezem</button></div>';
  document.body.append(ui);
  ui.addEventListener('click', e => {
    const b = e.target.closest('button[data-choice]');
    if (!b) return;
    const choice=b.dataset.choice;
    write(choice); ui.hidden=true;
    if (choice==='yes') { window['ga-disable-'+ID]=false; start(); }
    else clean();
  });
  const control = document.createElement('button');
  control.type='button'; control.className='dv-consent-control'; control.textContent='Mérési beállítások';
  control.addEventListener('click',()=> {ui.hidden=false;ui.querySelector('button').focus();});
  (document.querySelector('footer .meta') || document.querySelector('footer') || document.body).append(control);
  if (eligible && !read()) ui.hidden=false;
  start();
})();
