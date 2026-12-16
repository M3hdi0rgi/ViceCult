/* Liquid-metal storefront enhancements. No product data, order or API mutations. */
(() => {
  'use strict';
  const NS='http://www.w3.org/2000/svg';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const $=(q,root=document)=>root.querySelector(q);
  const $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
  const materials=Object.freeze({
    sensory:'sensory',artifacts:'artifacts',architecture:'architecture',beyond:'beyond',
    new:'sensory',all:'sensory',hoodies:'sensory',tees:'sensory'
  });
  function materialFor(text) {
    const s=(text||'').toLowerCase();
    if(s.includes('artifact'))return 'artifacts';
    if(s.includes('architecture'))return 'architecture';
    if(s.includes('beyond'))return 'beyond';
    if(s.includes('sensory'))return 'sensory';
    if(/ritual|heresy|seraph|reaper|inoculum|infernal|crimson|death|demon/.test(s))return 'ritual';
    return 'sensory';
  }
  function svgEl(name,attrs={}) {
    const el=document.createElementNS(NS,name);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
    return el;
  }
  function installDefinitions() {
    const defs=svgEl('svg',{class:'metal-definitions','aria-hidden':'true',focusable:'false'});
    defs.innerHTML='<defs><linearGradient id="cc-chrome" x1="0" y1="0" x2=".84" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#12131a"/><stop offset=".13" stop-color="#e7e9ee"/><stop offset=".21" stop-color="#777985"/><stop offset=".30" stop-color="#0b0c10"/><stop offset=".38" stop-color="#9b9ca5"/><stop offset=".45" stop-color="#f3f4fa"/><stop offset=".49" stop-color="#73737c"/><stop offset=".57" stop-color="#14151a"/><stop offset=".67" stop-color="#666971"/><stop offset=".77" stop-color="#e2e4ed"/><stop offset=".89" stop-color="#364047"/><stop offset="1" stop-color="#90919d"/></linearGradient><filter id="cc-specular" x="-12%" y="-30%" width="124%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="height"/><feSpecularLighting in="height" surfaceScale="4" specularConstant=".75" specularExponent="18" lighting-color="#f2f3ff" result="light"><feDistantLight azimuth="225" elevation="45"/></feSpecularLighting><feComposite in="light" in2="SourceAlpha" operator="in"/><feBlend in="SourceGraphic" mode="screen"/></filter></defs>';
    const library=defs.querySelector('defs');
    for(const [id,colors] of Object.entries({
      'cc-metal-gold':['#24172c','#e4c688','#806e9a','#190f29','#c8a874','#f4e1b1','#7d5898','#251a30','#b18d58','#e8c99a','#302238','#9277ba'],
      'cc-metal-red':['#200c13','#f3c8c7','#9a4651','#200910','#a33c50','#ffe0d9','#733440','#260c16','#8d4550','#f5b7b9','#47232e','#b36b7a']
    })){
      const gradient=svgEl('linearGradient',{id,x1:'0',y1:'0',x2:'.84',y2:'1'});
      const stops=[0,.13,.21,.30,.38,.45,.49,.57,.67,.77,.89,1];
      colors.forEach((c,i)=>gradient.append(svgEl('stop',{offset:stops[i],'stop-color':c})));
      library.append(gradient);
    }
    document.body.prepend(defs);
  }
  const paths={
    frame:'M 18 4 C 46 3 71 6 122 4 S 229 1 281 4 S 451 6 509 3 S 648 4 710 4 S 900 1 975 5 Q 993 6 995 23 C 996 145 993 201 996 302 S 992 486 996 623 Q 995 645 974 646 C 940 647 925 643 899 646 S 806 647 773 646 S 677 642 616 646 S 501 649 442 646 S 254 644 212 647 S 67 642 21 646 Q 5 646 5 626 L 4 25 Q 4 7 18 4 Z',
    nav:'M 18 5 C 101 5 145 2 228 5 S 347 6 420 4 S 583 3 662 5 S 860 3 981 5 Q 995 5 995 18 L 995 132 Q 995 142 981 144 C 867 144 806 140 736 144 S 641 146 558 144 S 398 145 317 143 S 121 146 20 144 Q 5 143 5 131 L 5 18 Q 5 5 18 5 Z',
    button:'M 18 6 C 91 3 164 9 244 5 S 469 3 544 6 S 705 3 797 6 S 932 5 974 6 Q 995 7 995 25 L 995 122 Q 992 144 974 144 C 890 147 851 141 783 144 S 530 145 443 144 S 290 142 210 145 S 87 143 24 145 Q 5 145 5 126 L 5 24 Q 5 8 18 6 Z'
  };
  function LiquidMetalBorder(el,{variant='frame',drips=true}={}) {
    if(!el||el.querySelector(':scope > .metal-edge'))return;
    el.classList.add('metal-frame');
    const short=variant!=='frame';
    const edge=svgEl('svg',{class:'metal-edge',viewBox:short?'0 0 1000 150':'0 0 1000 650',preserveAspectRatio:'none','aria-hidden':'true',focusable:'false'});
    const d=paths[variant]||paths.frame;
    for(const cl of ['metal-dark','metal-body','metal-accent','metal-spark','metal-glint'])edge.append(svgEl('path',{class:cl,d}));
    if(drips){
      const bottom=short?144:646;
      // Fluid necks merge into the lower rim; no disconnected ornamental beads.
      [112,792].forEach((x,i)=>{
        const depth=short?(i?12:8):(i?34:23);
        const drop=svgEl('path',{class:'metal-drop',d:`M ${x-21} ${bottom-1} Q ${x-5} ${bottom-1} ${x-4} ${bottom+depth*.32} C ${x-8} ${bottom+depth*.71} ${x-4} ${bottom+depth} ${x} ${bottom+depth} C ${x+5} ${bottom+depth} ${x+9} ${bottom+depth*.67} ${x+5} ${bottom+depth*.30} Q ${x+5} ${bottom-1} ${x+21} ${bottom-1} Z`});
        edge.append(drop);
      });
    }
    el.append(edge);
  }
  function DrippingChromeFrame(el){LiquidMetalBorder(el);}
  function MercuryButton(el) {
    if(!el||el.classList.contains('mercury-button'))return;
    el.classList.add('mercury-button');
    LiquidMetalBorder(el,{variant:'button',drips:false});
    if(!matchMedia('(pointer:fine)').matches)return;
    el.addEventListener('pointermove',e=>{
      const r=el.getBoundingClientRect();
      el.style.setProperty('--mx',((e.clientX-r.left)/r.width*70+15)+'%');
      el.style.setProperty('--my',((e.clientY-r.top)/r.height*70+15)+'%');
    },{passive:true});
  }
  function MetallicProductCard(card){
    const label=card.querySelector('.product-sub')?.textContent;
    const name=card.querySelector('.product-name')?.textContent;
    card.dataset.material=materialFor(label+' '+name);
    DrippingChromeFrame(card.querySelector('.product-media'));
  }
  function LiquidNavigation(){
    LiquidMetalBorder($('.site-header'),{variant:'nav'});
    MercuryButton($('#bagOpen'));
  }
  function LiquidCartDrawer(){
    const header=$('.bag-heading');LiquidMetalBorder(header,{variant:'nav',drips:false});
    for(const el of $$('.bag-bottom .primary,.order-dialog .primary,.purchase-bar .primary'))MercuryButton(el);
  }
  function CollectionMaterialProvider(){
    $$('.collection-tile').forEach(tile=>{tile.dataset.material=materials[tile.dataset.collection]||'sensory';DrippingChromeFrame(tile)});
    const grid=$('#productGrid');
    const decorate=()=>$$('.product-card',grid).forEach(MetallicProductCard);
    decorate();new MutationObserver(decorate).observe(grid,{childList:true});
    const detail=$('#detailCollection');
    const updateDetail=()=>{$('#productDialog').dataset.material=materialFor(detail.textContent+' '+$('#productTitle').textContent)};
    new MutationObserver(updateDetail).observe(detail,{childList:true,characterData:true,subtree:true});
    document.addEventListener('click',e=>{
      const b=e.target.closest('[data-collection],[data-filter],[data-shop]');
      if(b){const next=b.dataset.collection||b.dataset.filter||b.dataset.shop;$('#shop').dataset.material=materials[next]||'sensory';}
    });
  }
  function MetallicPageTransition(){
    const veil=$('.metal-page-transition');let timer;
    const wave=svgEl('svg',{viewBox:'0 0 260 1000',preserveAspectRatio:'none','aria-hidden':'true'});
    wave.append(svgEl('path',{d:'M 52 -30 C 170 80 40 188 119 320 S 193 467 105 560 S 13 730 121 836 S 164 973 81 1040 L 150 1040 C 246 910 116 862 174 751 S 249 584 180 496 S 107 355 190 246 S 309 61 167 -30Z',fill:'url(#cc-chrome)',opacity:'.8'}));
    wave.append(svgEl('path',{d:'M 52 -30 C 170 80 40 188 119 320 S 193 467 105 560 S 13 730 121 836 S 164 973 81 1040',stroke:'#edf0f6','stroke-width':'1',fill:'none'}));
    veil.append(wave);
    document.addEventListener('click',e=>{
      const trigger=e.target.closest('[data-shop],[data-collection],[data-filter]');
      if(!trigger||reduced.matches)return;
      veil.classList.remove('active');void veil.offsetWidth;veil.classList.add('active');
      clearTimeout(timer);timer=setTimeout(()=>veil.classList.remove('active'),560);
    });
  }
  // A single procedural WebGL surface. A signed-distance ribbon is raised to a convex
  // height field; finite differences derive the normal, and that normal samples a
  // virtual studio environment via the reflected viewing vector. No photo textures.
  const VERT=`attribute vec2 a_position;void main(){gl_Position=vec4(a_position,0.,1.);}`;
  const FRAG=`
    precision mediump float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_pointer;
    float field(vec2 p) {
      vec2 q=p/vec2(1.02,.350);
      float a=atan(q.y,q.x);
      float r=length(q);
      float ripple=.035*sin(a*5.+u_time*.55)+.021*sin(a*9.-u_time*.41)+.014*sin(a*13.+u_time*.31);
      float d=(r-(1.+ripple))*.34;
      float w=.026+.011*sin(a*3.+u_time*.46)+.009*sin(a*7.-u_time*.37);
      float droop=.018*pow(max(0.,sin(a*4.+.9)),8.)*smoothstep(0.,.35,p.y*-1.);
      return abs(d-droop)-max(.013,w);
    }
    float heightAt(vec2 p) {
      float v=clamp(-field(p)/.055,0.,1.);
      return .041*sqrt(v*(2.-v));
    }
    vec3 studio(vec3 r) {
      float box1=pow(max(0.,dot(r,normalize(vec3(-.85,.97,.65)))),11.);
      float box2=pow(max(0.,dot(r,normalize(vec3(.65,-.38,.9)))),18.);
      float stripe=(r.y+.18+.11*sin(r.x*6.))/.105;
      float rimDist=(r.x+.38)/.105;
      float strip=exp(-stripe*stripe);
      float rim=exp(-rimDist*rimDist)*.52;
      float darkband=smoothstep(-.7,.55,r.z)*.11;
      vec3 base=vec3(.028,.029,.035)+vec3(darkband);
      base+=vec3(.77,.83,.94)*box1*1.9+vec3(.93,.91,.85)*box2*1.7;
      base+=vec3(.88,.91,1.)*strip*.94+vec3(.53,.55,.6)*rim;
      base+=vec3(.23,.12,.32)*pow(max(0.,dot(r,normalize(vec3(.95,.1,-.15)))),9.);
      base+=vec3(.39,.12,.078)*pow(max(0.,dot(r,normalize(vec3(-.2,-.93,.2)))),14.)*.8;
      return base;
    }
    void main(){
      vec2 p=(gl_FragCoord.xy-.5*u_resolution)/u_resolution.y;
      // Maintain a consistent metal silhouette as the stage changes shape.
      p.x*=2.65*u_resolution.y/u_resolution.x;
      float d=field(p);
      float aa=max(.0015,1.2/u_resolution.y);
      float alpha=1.-smoothstep(-aa,aa,d);
      if(alpha<.002){gl_FragColor=vec4(0.);return;}
      float eps=.003;
      float hx=(heightAt(p+vec2(eps,0.))-heightAt(p-vec2(eps,0.)))/(2.*eps);
      float hy=(heightAt(p+vec2(0.,eps))-heightAt(p-vec2(0.,eps)))/(2.*eps);
      vec3 n=normalize(vec3(-hx,-hy,1.));
      vec3 v=normalize(vec3(u_pointer.x*.12,u_pointer.y*.1,1.));
      vec3 r=reflect(-v,n);
      vec3 c=studio(r);
      float fresnel=pow(1.-max(0.,dot(n,v)),3.);
      c+=vec3(.17,.19,.23)*fresnel;
      c*=.72+.28*smoothstep(0.,.018,-d);
      c=c/(c+vec3(.42));
      c=pow(c,vec3(.88));
      gl_FragColor=vec4(c,alpha);
    }`;
  function ChromeLogo(){
    const canvas=$('#mercuryCanvas'),stage=canvas?.parentElement;
    if(!canvas||!stage)return;
    const fallback=$('.chrome-logo-fallback',stage);
    if(fallback){
      fallback.querySelector('path').setAttribute('stroke','url(#cc-chrome)');
      fallback.querySelector('path').setAttribute('filter','url(#cc-specular)');
    }
    // Reduced motion/data-saving preferences get the static reflective SVG.
    if(reduced.matches||navigator.connection?.saveData)return;
    let gl;
    try{gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'low-power'});}catch{return}
    if(!gl)return;
    const compile=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null}return s;};
    const v=compile(gl.VERTEX_SHADER,VERT),f=compile(gl.FRAGMENT_SHADER,FRAG);
    if(!v||!f){if(v)gl.deleteShader(v);if(f)gl.deleteShader(f);gl.getExtension('WEBGL_lose_context')?.loseContext();return;}
    const program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);gl.deleteShader(v);gl.deleteShader(f);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.getExtension('WEBGL_lose_context')?.loseContext();return;}
    gl.useProgram(program);
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const res=gl.getUniformLocation(program,'u_resolution'),time=gl.getUniformLocation(program,'u_time'),pointer=gl.getUniformLocation(program,'u_pointer');
    let visible=true,frame=0,last=0,elapsed=0,prev=0,mouse=[0,0],cur=[0,0],lost=false;
    const small=matchMedia('(max-width:760px)').matches;
    const maxDPR=small?1:1.35;
    const maxFPS=small?24:30;
    function resize(){
      const r=stage.getBoundingClientRect();
      const dpr=Math.min(devicePixelRatio||1,maxDPR,640/Math.max(1,r.width),240/Math.max(1,r.height));
      canvas.width=Math.max(1,Math.round(r.width*dpr));canvas.height=Math.max(1,Math.round(r.height*dpr));
      gl.viewport(0,0,canvas.width,canvas.height);
    }
    function draw(now){
      frame=0;
      if(!visible||document.hidden||lost||reduced.matches)return;
      if(prev)elapsed+=Math.min((now-prev)/1000,.075)*.5;
      prev=now;
      if(now-last>=1000/maxFPS-2){
        cur[0]+=(mouse[0]-cur[0])*.08;cur[1]+=(mouse[1]-cur[1])*.08;
        gl.uniform2f(res,canvas.width,canvas.height);gl.uniform1f(time,elapsed);gl.uniform2f(pointer,cur[0],cur[1]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
        last=now;stage.dataset.shader='active';
      }
      frame=requestAnimationFrame(draw);
    }
    function sync(){
      if(frame){cancelAnimationFrame(frame);frame=0;}prev=0;
      if(reduced.matches){stage.removeAttribute('data-shader');return;}
      if(visible&&!document.hidden&&!lost)frame=requestAnimationFrame(draw);
    }
    resize();if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);else window.addEventListener('resize',resize,{passive:true});
    if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{rootMargin:'40px'}).observe(stage);
    document.addEventListener('visibilitychange',sync);reduced.addEventListener?.('change',sync);
    stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();mouse=[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2];},{passive:true});
    stage.addEventListener('pointerleave',()=>{mouse=[0,0]},{passive:true});
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;stage.removeAttribute('data-shader');sync();});
    // Keep the accessible static fallback after context loss rather than allocate another context.
    sync();
  }
  installDefinitions();
  LiquidNavigation();
  DrippingChromeFrame($('.hero-visual'));
  DrippingChromeFrame($('#detailFrame'));
  $$('button.primary,button.outline').forEach(MercuryButton);
  LiquidCartDrawer();
  CollectionMaterialProvider();
  MetallicPageTransition();
  ChromeLogo();
})();
