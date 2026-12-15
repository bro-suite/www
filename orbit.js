(() => {
  const art = document.querySelector('.hero-art');
  if (!art) return;
  const icons = [...art.querySelectorAll('.art-icon')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hint = document.createElement('div');
  hint.className='orbit-hint'; hint.id='orbit-hint'; hint.setAttribute('role','tooltip'); hint.hidden=true;
  document.body.append(hint);
  let angle = 0, last = 0, frame = 0, hovering = null, focused = null;
  function showHint() {
    const icon=hovering || focused;
    if (!icon) { hint.hidden=true; return; }
    hint.textContent=icon.dataset.tooltip || icon.getAttribute('aria-label') || '';
    hint.hidden=false;
    const r=icon.getBoundingClientRect(), h=hint.offsetHeight, w=hint.offsetWidth;
    hint.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';
    hint.style.top=(r.top-h-10>=12 ? r.top-h-10 : Math.min(innerHeight-h-12,r.bottom+10))+'px';
  }
  function draw() {
    const width=art.clientWidth, height=art.clientHeight;
    const size=icons[0]?.offsetWidth ?? 44;
    const rx=Math.max(0,(width-size)/2-8), ry=Math.max(0,(height-size)/2-8);
    icons.forEach((icon,i) => {
      const a=angle + i*2*Math.PI/icons.length-Math.PI/2;
      icon.style.left='50%'; icon.style.top='50%';
      icon.style.transform=`translate(-50%, -50%) translate(${Math.cos(a)*rx}px, ${Math.sin(a)*ry}px)`;
    });
    showHint();
  }
  function tick(now) {
    if(last) angle=(angle+(now-last)*2*Math.PI/60000)%(2*Math.PI);
    last=now; draw(); frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); frame=0; last=0;
    draw();
    if(!motion.matches && !hovering && !document.hidden) frame=requestAnimationFrame(tick);
  }
  for(const icon of icons) {
    icon.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=icon;sync();}});
    icon.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse' && hovering===icon){hovering=null;sync();}});
    icon.addEventListener('focus',()=>{focused=icon;icon.setAttribute('aria-describedby',hint.id);showHint();});
    icon.addEventListener('blur',()=>{icon.removeAttribute('aria-describedby');if(focused===icon)focused=null;showHint();});
  }
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('resize',draw);
  window.addEventListener('scroll',showHint,{passive:true});
  sync();
})();
