const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
class El{
 constructor(){this.dataset={};this.children=[];this.style={setProperty(){}};this.attrs={};this.classList={toggle(){},remove(){},add(){}};this.listeners={};this.firstChild={textContent:''};this.open=false;this.hidden=false;this.textContent='';this.value='';}
 append(...els){this.children.push(...els)} replaceChildren(){this.children=[]} setAttribute(k,v){this.attrs[k]=v} addEventListener(k,fn){this.listeners[k]=fn} focus(){} scrollIntoView(){} showModal(){this.open=true} close(){this.open=false} closest(sel){return sel==='button'?this:sel==='#sizeOptions'&&this.dataset.size?this:null}
}
const ids={},query={},selectors={}; const get=id=>ids[id]||=(new El()); const sel=s=>query[s]||=(new El()); let click;
const doc={getElementById:get,createElement:()=>new El(),querySelector:sel,querySelectorAll:(s)=>selectors[s]||[],addEventListener:(type,fn)=>{if(type==='click')click=fn}};
let opened=null;
const ctx={document:doc,window:{open:(...args)=>{opened=args}},localStorage:{getItem:()=>null,setItem(){}},clearTimeout(){},setTimeout(){},console};
vm.createContext(ctx);
for(const file of ['demo-catalog.js','latest-drop.js','storefront.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
function event(data){let b=new El();b.dataset=data;click({target:b})}
assert.equal(get('productGrid').children.length,10);assert.match(get('resultCount').textContent,/10 designs/);
assert.equal(ctx.window.DEMO_LATEST_DROP.length,10);
assert.equal(get('heroFrame').dataset.view,'back');
event({heroView:'front'});assert.equal(get('heroFrame').dataset.view,'front');
event({heroView:'both'});assert.equal(get('heroFrame').dataset.view,'both');
event({hero:'sensory-venom'});assert.equal(get('heroProductName').textContent,'VENOM');assert.equal(get('heroFrame').dataset.view,'back');
event({filter:'hoodies'});assert.match(get('resultCount').textContent,/37 designs/);
event({filter:'all'});assert.match(get('resultCount').textContent,/57 designs/);
event({collection:'architecture'});assert.equal(get('productGrid').children.length,5);
event({collection:'sensory'});assert.equal(get('productGrid').children.length,10);
event({product:'sensory-hypnosis'});assert.equal(get('productTitle').textContent,'Hypnosis');assert.equal(get('viewControls').hidden,false);assert.equal(get('productDialog').open,true);assert.equal(get('detailFrame').dataset.view,'back');
event({view:'back'});assert.equal(get('detailFrame').dataset.view,'back');
event({view:'front'});assert.equal(get('detailFrame').dataset.view,'front');
event({size:'L'});assert.equal(get('addBag').disabled,false);get('addBag').listeners.click();assert.equal(get('bagCount').textContent,1);assert.equal(get('subtotal').textContent,'280 MAD');
event({bagAction:'plus',id:'sensory-hypnosis',size:'L'});assert.equal(get('subtotal').textContent,'560 MAD');
get('reviewOrder').listeners.click();assert.match(get('orderText').textContent,/2 × Hypnosis/);assert.equal(get('orderDialog').open,true);get('sendOrder').listeners.click();assert.ok(opened[0].startsWith('https://wa.me/212702375950?text='));assert.match(decodeURIComponent(opened[0]),/2 × Hypnosis/);assert.match(decodeURIComponent(opened[0]),/560 MAD/);assert.doesNotMatch(decodeURIComponent(opened[0]),/demo/i);
console.log('PASS 10 latest, 57 total, 37 hoodies, collection filters, hero switch, front/back, sizes, cart, quantity, WhatsApp order');

// Every Instagram T-shirt must use verified local media in both snapshot and live feeds.
const repaired=ctx.window.DEMO_CATALOG.filter(p=>p.category==='tees'&&p.id.startsWith('ig-product-'));
assert.equal(repaired.length,10);
for(const p of repaired){
  assert.match(p.image,/^assets\/tees\/[a-z-]+\.webp$/);
  const bytes=fs.readFileSync(p.image);assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
  event({product:p.id});assert.equal(get('detailImage').src,p.image);
}
assert.equal(ctx.window.DEMO_CATALOG.find(p=>p.id==='vice-expansion-10').image,'product-10.webp');
event({filter:'tees'});assert.match(get('resultCount').textContent,/20 designs/);
// Simulate a refresh supplying expired links and even a missing Horus image.
const live=ctx.window.DEMO_CATALOG.map(p=>p.id.startsWith('ig-product-')?{...p,image:p.name==='Horus Oracle'?'':'https://expired.cdninstagram.com/mockup.webp'}:p).concat([{...ctx.window.DEMO_LATEST_DROP[0],active:false}]);
ctx.CC=ctx.window.CC={read:()=>Promise.resolve(live)};
vm.runInContext(fs.readFileSync('storefront.js','utf8'),ctx);
setImmediate(()=>{
  event({filter:'tees'});assert.match(get('resultCount').textContent,/20 designs/);
  for(const p of repaired){event({product:p.id});assert.equal(get('detailImage').src,p.image);}
  event({filter:'new'});assert.match(get('resultCount').textContent,/9 designs/);console.log('PASS inactive latest design respected');
  console.log('PASS 10 exact local T-shirt assets, 20 T-shirts retained, live refresh overrides obsolete and empty artwork URLs');
});

