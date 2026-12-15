// A single privacy-limited pageview for known production pages only.
(() => {
  const apps = { 'write.brosuite.net':'writebro', 'calc.brosuite.net':'calcbro', 'pitch.brosuite.net':'pitchbro', 'pixel.brosuite.net':'pixelbro', 'reel.brosuite.net':'reelbro', 'note.brosuite.net':'notebro', 'play.brosuite.net':'playbro', 'sound.brosuite.net':'soundbro', 'space.brosuite.net':'spacebro' };
  const pages = new Set(['calcbro','mailbro','notebro','pitchbro','pixelbro','playbro','reelbro','soundbro','spacebro','surfbro','writebro']);
  const website = location.hostname === 'brosuite.net' || location.hostname === 'www.brosuite.net';
  const websiteStage = location.hostname === 'bro-stage.skbg.net';
  const allowedEvents = new Set(Object.values(apps).map(name => 'start-' + name).concat('install-surfbro'));
  if (website || websiteStage) for (const link of document.querySelectorAll('a[href]')) {
    const url = new URL(link.href, location.href);
    let name = url.protocol === 'https:' && Object.hasOwn(apps, url.hostname) && (url.pathname === '/' || url.pathname === '/index.html') ? apps[url.hostname] : undefined;
    const store = url.protocol === 'https:' && url.hostname === 'chromewebstore.google.com' && url.pathname === '/detail/surfbro/ncgmcnokbdnodenidackcldbkpbikfjn';
    if (name || store) { link.dataset.goatcounterClick = store ? 'install-surfbro' : 'start-' + name; link.dataset.goatcounterNoSession = '1'; }
  }
  const safeHash = () => !location.hash || (website && ['#apps','#approach','#features','#install','#support'].includes(location.hash));
  if (location.protocol !== 'https:' || location.search || !safeHash() || window !== window.top || '__TAURI_INTERNALS__' in window) return;
  let id;
  if (Object.hasOwn(apps, location.hostname) && (location.pathname === '/' || location.pathname === '/index.html')) id = '/app/' + apps[location.hostname];
  else if (website) {
    const path = location.pathname.replace(/\/index\.html$/, '/');
    if (path === '/') id = '/website/home';
    else if (path === '/surfbro/privacy/') id = '/website/surfbro/privacy';
    else { const name = /^\/([a-z]+)\/$/.exec(path)?.[1]; if (pages.has(name)) id = '/website/' + name; }
  }
  if (!id || document.querySelector('script[data-goatcounter]')) return;
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.dataset.goatcounter = 'https://brosuite.goatcounter.com/count';
  script.dataset.goatcounterSettings = JSON.stringify({path:id, title:id, referrer:'', no_events:true, no_onload:true});
  const originalPage = location.origin + location.pathname;
  script.onload = () => {
    // count.js reads location.search at count time; never send a URL changed while loading.
    if (location.origin + location.pathname !== originalPage || location.search || !safeHash()) return;
    try {
      const counter = window.goatcounter;
      if (typeof counter?.count !== 'function' || typeof counter.get_data !== 'function') return;
      const getData = counter.get_data;
      counter.get_data = vars => {
        if (location.origin + location.pathname !== originalPage || location.search || !safeHash()) return {p:null};
        const event = vars?.event === true;
        const eventName = event && website && allowedEvents.has(vars.path) ? vars.path : null;
        if (event && !eventName) return {p:null};
        const data = getData(vars);
        data.p = eventName || id; data.t = eventName || id; data.r = '';
        delete data.q; delete data.s; delete data.b;
        if (eventName) data.e = true; else delete data.e;
        return data;
      };
      counter.count();
      if (website && typeof counter.bind_events === 'function') counter.bind_events();
    } catch { /* Analytics must never affect the app. */ }
  };
  script.src = 'https://gc.zgo.at/count.js';
  document.head.append(script);
})();
