/* Obsidian glass: a static liquid-glass and chrome skin for the existing storefront.
   No render loop, WebGL, generated product art or commerce-state modifications. */
(() => {
  'use strict';
  const $=(q,root=document)=>root.querySelector(q);
  const $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
  const materials=Object.freeze({sensory:'sensory',artifacts:'artifacts',architecture:'architecture',beyond:'beyond',new:'sensory',all:'sensory',hoodies:'sensory',tees:'sensory'});
  function materialFor(text){
    const s=(text||'').toLowerCase();
    if(s.includes('artifact'))return 'artifacts';
    if(s.includes('architecture'))return 'architecture';
    if(s.includes('beyond'))return 'beyond';
    if(s.includes('sensory'))return 'sensory';
    if(/ritual|heresy|seraph|reaper|inoculum|infernal|crimson|death|demon/.test(s))return 'ritual';
    return 'sensory';
  }
  function LiquidMetalBorder(el,variant='frame'){
    if(!el)return;
    el.classList.add('glass-surface','glass-'+variant);
  }
  function DrippingChromeFrame(el){LiquidMetalBorder(el,'frame');}
  function MercuryButton(el){LiquidMetalBorder(el,'button');}
  function MetallicProductCard(card){
    card.dataset.material=materialFor((card.querySelector('.product-sub')?.textContent||'')+' '+(card.querySelector('.product-name')?.textContent||''));
    DrippingChromeFrame(card.querySelector('.product-media'));
  }
  function LiquidNavigation(){
    LiquidMetalBorder($('.site-header'),'nav');
    MercuryButton($('#bagOpen'));
  }
  function LiquidCartDrawer(){
    ['#bagDialog','#productDialog','#orderDialog','#zoomDialog'].forEach(id=>LiquidMetalBorder($(id),'dialog'));
    $$('.bag-bottom .primary,.order-dialog .primary,.purchase-bar .primary').forEach(MercuryButton);
  }
  function CollectionMaterialProvider(){
    const shop=$('#shop'),grid=$('#productGrid'),detail=$('#detailCollection');
    $$('.collection-tile').forEach(el=>{el.dataset.material=materials[el.dataset.collection]||'sensory';DrippingChromeFrame(el);});
    const decorate=()=>$$('.product-card',grid).forEach(MetallicProductCard);
    decorate();new MutationObserver(decorate).observe(grid,{childList:true});
    const decorateDetail=()=>{$('#productDialog').dataset.material=materialFor(detail.textContent+' '+$('#productTitle').textContent);};
    new MutationObserver(decorateDetail).observe(detail,{childList:true,characterData:true,subtree:true});
    document.addEventListener('click',e=>{
      const b=e.target.closest('[data-collection],[data-shop],[data-filter]');
      if(b)shop.dataset.material=materials[b.dataset.collection||b.dataset.shop||b.dataset.filter]||'sensory';
    });
  }
  function ChromeLogo(){LiquidMetalBorder($('.chrome-logo-stage'),'logo');}
  LiquidNavigation();
  ChromeLogo();
  DrippingChromeFrame($('.hero-visual'));
  DrippingChromeFrame($('#detailFrame'));
  $$('button.primary,button.outline').forEach(MercuryButton);
  LiquidCartDrawer();
  CollectionMaterialProvider();
})();
