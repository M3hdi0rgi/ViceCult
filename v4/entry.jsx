import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import LiquidChrome from './vendor/LiquidChrome.jsx';
import AnimatedContent from './vendor/AnimatedContent.jsx';
import CircularCarousel from './vendor/CircularCarousel.jsx';
import Magnet from './vendor/Magnet.jsx';
import GlareHover from './vendor/GlareHover.jsx';

const ids=['sensory-hypnosis','sensory-venom','sensory-euphoria'];
const colors={sensory:'#eef5e3',architecture:'#e5e8fc',artifacts:'#ffdfa0',beyond:'#e5caff'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mobile=matchMedia('(max-width:760px)');
function useCatalog(){
  const [products,setProducts]=useState(()=>window.CC_CATALOG||window.DEMO_LATEST_DROP||[]);
  useEffect(()=>{const update=e=>setProducts(e.detail);window.addEventListener('cc:catalog',update);if(window.CC_CATALOG)setProducts(window.CC_CATALOG);return()=>window.removeEventListener('cc:catalog',update)},[]);
  return products;
}
function ShaderStage(){
  const [color,setColor]=useState(colors.sensory);
  useEffect(()=>{
    const change=e=>{const target=e.target.closest('[data-collection],[data-shop],[data-filter]');if(!target)return;const key=target.dataset.collection||target.dataset.shop||target.dataset.filter;setColor(colors[key]||colors.sensory);document.documentElement.dataset.material=key;};
    document.addEventListener('click',change);return()=>document.removeEventListener('click',change);
  },[]);
  return <LiquidChrome color={color} speed={reduced.matches?0:.53} amplitude={.38} frequencyX={1.8} frequencyY={2.2} detail={3} depth={1.1} thickness={1.22} roughness={.28} exposure={1.38} interactive={!reduced.matches} rippleStrength={reduced.matches?0:.45} tilt={.85} maxDevicePixelRatio={mobile.matches?1.4:1.8} className="acid-chrome" />;
}
const formatPrice=v=>Number(v).toLocaleString('en-MA',{maximumFractionDigits:2})+' MAD';
function FeatureRail(){
  const catalog=useCatalog();
  return <div className="exhibition-grid">{ids.map((id,i)=>{
    const p=catalog.find(item=>item.id===id);if(!p)return null;
    return <AnimatedContent key={id} className="exhibit-wrap" trigger="scroll" distance={24} duration={.85} delay={.12*i} initialOpacity={.8} scale={.98}>
      <GlareHover width="100%" borderRadius="10px" className="exhibit-glare" glareColor={p.accent||"#d6ff95"} glareOpacity={.35} glareSize={24} mode="hover" variant="twin" softness={.78}><button className="exhibit-card" type="button" data-product={p.id} style={{'--product-accent':p.accent||'#b9ef42'}} aria-label={'View '+p.name}>
        <span className={'exhibit-photo'+(p.splitMockup?' is-split':'')}><span className="exhibit-artwork"><img src={p.image} alt={p.name+(p.splitMockup?' original back mockup':' original mockup')} decoding="async" /></span></span>
        <span className="exhibit-meta"><strong>{p.name}</strong><span>{formatPrice(p.price)} <b>↗</b></span></span>
      </button></GlareHover>
    </AnimatedContent>;
  })}</div>;
}
const collections=[
  {id:'sensory',product:'sensory-euphoria',title:'Sensory Relics',subtitle:'10 designs'},
  {id:'architecture',product:'inner-temple',title:'Architecture of the Soul',subtitle:'5 designs'},
  {id:'artifacts',product:'prism-of-existence',title:'Artifacts of Consciousness',subtitle:'5 designs'},
  {id:'beyond',product:'ego-awakening',title:'Beyond Perception',subtitle:'3 designs'}
];
function Orbit(){
  const catalog=useCatalog();const items=collections.flatMap(c=>{const p=catalog.find(p=>p.id===c.product);return p?[{id:c.id,src:p.image,alt:p.name+' original mockup',title:c.title,subtitle:c.subtitle}]:[]});
  if(items.length<2)return null;
  return <CircularCarousel items={items} preset="orbit" cardWidth={mobile.matches?200:330} aspectRatio={1.5} gap={35} curve={0} stretch={0} parallax={0} innerShade={0} depthFade={0} cornerRadius={7} captions={true} autoplay={reduced.matches?'none':'drift'} speed={5} onItemClick={item=>document.querySelector('.collection-tile[data-collection="'+item.id+'"]')?.click()} />;
}
function HeroActions(){
 return <><Magnet padding={48} magnetStrength={4} maxOffset={6} scale={1.015} disabled={mobile.matches||reduced.matches} wrapperClassName="hero-magnet">
   <GlareHover borderRadius="7px" glareColor="#fbffeb" glareOpacity={.52} glareSize={38} softness={.83} mode="hover" variant="sheen" className="cta-glare">
    <button className="primary" data-shop="new">Explore the drop <span>↗</span></button>
   </GlareHover></Magnet><button className="text-link light" data-shop="all">Shop all clothing <span>→</span></button></>;
}
const mount=(id,Component)=>{const el=document.getElementById(id);if(el)createRoot(el).render(<Component/>);};
mount('shaderMount',ShaderStage);
mount('featureMount',FeatureRail);
mount('heroActions',HeroActions);
const orbit=document.getElementById('collectionOrbit');
if(orbit){
 const show=()=>mount('collectionOrbit',Orbit);
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();show()}},{rootMargin:'300px'});observer.observe(orbit);}else show();
}
if(!reduced.matches){
  document.addEventListener('pointermove',e=>{
    const target=e.target.closest('.primary,.exhibit-card,.product-media,.hero-visual,.site-header,.bag-button');
    if(!target)return;const bounds=target.getBoundingClientRect();
    target.style.setProperty('--gx',((e.clientX-bounds.x)/bounds.width*100).toFixed(1)+'%');
    target.style.setProperty('--gy',((e.clientY-bounds.y)/bounds.height*100).toFixed(1)+'%');
  },{passive:true});
}
