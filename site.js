document.addEventListener('click',e=>{const f=e.target.closest('button[data-filter]');if(!f)return;const v=f.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===f)));let n=0;document.querySelectorAll('[data-event]').forEach(x=>{x.hidden=v!=='all'&&x.dataset.event!==v;if(!x.hidden)n++});const empty=document.querySelector('[data-empty]');if(empty)empty.hidden=n>0});document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.mobile-nav,.navmenu').forEach(x=>x.open=false)});
document.querySelectorAll(".mobile-panel a").forEach(a=>a.addEventListener("click",()=>{const m=a.closest("details");if(m)m.open=false}));

// Sticky shared header, one observer, and reduced-motion-aware FAQ disclosure.
(()=> {
  const header = document.querySelector('.navhead');
  if (header) {
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, {passive:true});
  }
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // One observer, one reveal per target. No motion is required to read the page.
  if (!motion.matches && 'IntersectionObserver' in window) {
    const groups = [
      ['.photo', 'motion-photo'],
      ['main .serif, main .quote, .group-title, .ringato-day', 'motion-poetry'],
      ['.ringato-schedule, .service-editorial, .detail-bottom, .media-gallery, .home-service', 'motion-rule']
    ];
    const targets = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({target,isIntersecting}) => {
        if (isIntersecting) { target.classList.add('is-revealed'); observer.unobserve(target); }
      });
    }, {threshold:0.15});
    groups.forEach(([selector,kind]) => document.querySelectorAll(selector).forEach(el => {
      el.classList.add(kind); targets.add(el);
    }));
    targets.forEach(el => observer.observe(el));
    const hero = document.querySelector('.hero .photo');
    const desktop = window.matchMedia('(min-width:951px)');
    let frame = 0;
    const drift = () => {
      frame = 0;
      if (!hero || motion.matches || !desktop.matches) { hero?.style.removeProperty('--hero-drift'); return; }
      const y = Math.max(0, Math.min(16, window.scrollY * .035));
      hero.style.setProperty('--hero-drift', y.toFixed(2)+'px');
    };
    const queueDrift = () => { if (!frame) frame = requestAnimationFrame(drift); };
    if (hero) {
      window.addEventListener('scroll', queueDrift, {passive:true});
      desktop.addEventListener?.('change', queueDrift);
      queueDrift();
    }
    const cta = document.querySelector('.hero .primary');
    const resonate = () => { if (!motion.matches) cta?.classList.add('resonating'); };
    cta?.addEventListener('pointerenter', resonate, {once:true});
    cta?.addEventListener('focus', resonate, {once:true});
    motion.addEventListener?.('change', e => {
      if (e.matches) {
        observer.disconnect();
        targets.forEach(el => el.classList.remove('motion-photo','motion-poetry','motion-rule','is-revealed'));
        cta?.classList.remove('resonating');
        window.removeEventListener('scroll', queueDrift);
        if (frame) cancelAnimationFrame(frame);
        hero?.style.removeProperty('--hero-drift');
      }
    });
  }
  document.querySelectorAll('main details').forEach(detail => {
    const summary = detail.querySelector('summary');
    if (!summary) return;
    let animation;
    let desired = detail.open;
    summary.addEventListener('click', event => {
      if (motion.matches || !detail.animate) { animation?.cancel(); return; }
      event.preventDefault();
      const start = detail.getBoundingClientRect().height;
      animation?.cancel();
      desired = animation ? !desired : !detail.open;
      if (desired) detail.open = true;
      const end = desired ? detail.scrollHeight + 1 : summary.offsetHeight + parseFloat(getComputedStyle(detail).paddingTop) + parseFloat(getComputedStyle(detail).paddingBottom) + parseFloat(getComputedStyle(detail).borderTopWidth);
      animation = detail.animate({height:[start+'px',end+'px']},{duration:260,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
      animation.onfinish = () => { detail.open=desired; animation.cancel(); animation=undefined; };
    });
  });
})();
