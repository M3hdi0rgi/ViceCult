(() => {
  'use strict';
  const media=document.getElementById('chromeFilm');
  const stage=document.getElementById('acidStage');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const small=matchMedia('(max-width:760px)');
  const connection=navigator.connection;
  let visible=true, ready=false, scrolling=false, scrollTimer=0, currentSrc='', failed=false;
  const canAnimate=()=>!reduced.matches&&!connection?.saveData&&!['slow-2g','2g'].includes(connection?.effectiveType);
  function refresh(){
    if(!media||!stage)return;
    const active=ready&&visible&&!document.hidden&&!scrolling&&!document.querySelector('dialog[open]')&&canAnimate()&&!failed;
    if(!active){media.pause();return;}
    const src='v4-media/chrome-'+(small.matches?'mobile':'desktop')+'.mp4';
    if(currentSrc!==src){currentSrc=src;media.classList.remove('is-playing');media.src=src;}
    media.play().catch(()=>{ /* The high-resolution CSS poster remains visible. */ });
  }
  if(media&&stage){
    media.muted=true;
    media.addEventListener('playing',()=>media.classList.add('is-playing'));
    media.addEventListener('error',()=>{failed=true;media.classList.remove('is-playing');});
    if('IntersectionObserver' in window){
      new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);refresh();},{threshold:.02}).observe(stage);
    }
    document.addEventListener('visibilitychange',refresh);
    const observe=new MutationObserver(refresh);
    document.querySelectorAll('dialog').forEach(dialog=>observe.observe(dialog,{attributes:true,attributeFilter:['open']}));
    window.addEventListener('scroll',()=>{if(!scrolling){scrolling=true;refresh();}clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{scrolling=false;refresh();},160);},{passive:true});
    for(const q of [small,reduced])q.addEventListener?.('change',()=>{failed=false;refresh();});
    connection?.addEventListener?.('change',refresh);
    const start=()=>{const activate=()=>{ready=true;refresh()};if('requestIdleCallback' in window)requestIdleCallback(activate,{timeout:750});else setTimeout(activate,250);};
    if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true});
  }
  // Lightweight pointer attraction and reflective edge sweeps, using transforms
  // and opacity rather than a full framework or document-wide pointer work.
  const cta=document.querySelector('#heroActions .primary');
  if(cta&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    let frame=0,px=0,py=0;
    cta.addEventListener('pointermove',e=>{
      if(reduced.matches)return;px=e.clientX;py=e.clientY;
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;const r=cta.getBoundingClientRect();const x=(px-r.left-r.width/2)/r.width*9;const y=(py-r.top-r.height/2)/r.height*9;cta.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';});
    },{passive:true});
    cta.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);frame=0;cta.style.transform='';});
  }
  const toggle=document.getElementById('orbitToggle'),orbit=document.getElementById('collectionOrbit');
  let loaded=false,loading=false;
  toggle?.addEventListener('click',async()=>{
    if(!orbit||loading)return;
    const open=orbit.hidden;
    orbit.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close 3D explorer':'Explore in 3D ↗';
    if(!open||loaded)return;
    loading=true;toggle.disabled=true;toggle.textContent='Loading 3D explorer…';
    try{
      const link=document.createElement('link');link.rel='stylesheet';link.href='v4-build/v4.css?v=42';document.head.append(link);
      await import('./v4-build/v4.js?v=42');loaded=true;toggle.textContent='Close 3D explorer';
    }catch{orbit.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.textContent='Retry 3D explorer';}
    finally{loading=false;toggle.disabled=false;}
  });
})();
