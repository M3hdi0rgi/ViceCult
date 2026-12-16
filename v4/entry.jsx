import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import CircularCarousel from './vendor/CircularCarousel.jsx';

const collections=[
  {id:'sensory',product:'sensory-euphoria',title:'Sensory Relics',subtitle:'10 designs'},
  {id:'architecture',product:'inner-temple',title:'Architecture of the Soul',subtitle:'5 designs'},
  {id:'artifacts',product:'prism-of-existence',title:'Artifacts of Consciousness',subtitle:'5 designs'},
  {id:'beyond',product:'ego-awakening',title:'Beyond Perception',subtitle:'3 designs'}
];
function Orbit(){
  const [catalog,setCatalog]=useState(()=>window.CC_CATALOG||window.DEMO_LATEST_DROP||[]);
  useEffect(()=>{const update=e=>setCatalog(e.detail);window.addEventListener('cc:catalog',update);return()=>window.removeEventListener('cc:catalog',update)},[]);
  const mobile=matchMedia('(max-width:760px)').matches;
  const items=collections.flatMap(c=>{const p=catalog.find(p=>p.id===c.product);return p?[{id:c.id,src:p.image,alt:p.name+' original mockup',title:c.title,subtitle:c.subtitle}]:[]});
  if(items.length<2)return null;
  return <CircularCarousel items={items} preset="orbit" cardWidth={mobile?200:330} aspectRatio={1.5} gap={35} curve={0} stretch={0} parallax={0} innerShade={0} depthFade={0} cornerRadius={7} captions={true} autoplay="off" speed={5} onItemClick={item=>document.querySelector('.collection-tile[data-collection="'+item.id+'"]')?.click()} />;
}
const root=document.getElementById('collectionOrbit');
if(root)createRoot(root).render(<Orbit/>);
