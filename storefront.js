(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const latest=window.DEMO_LATEST_DROP||[];
  const latestById=new Map(latest.map(p=>[p.id,p]));
  const orderPhone='212702375950'; // Existing Chaos Cult WhatsApp contact.
  // Keep recovered original Instagram artwork local, even on read-only live catalogue refreshes.
  const artworkOverrides=new Map([...(window.DEMO_CATALOG||[]).filter(p=>p.category==='tees'&&(p.image.startsWith('assets/tees/')||(p.id==='vice-expansion-10'&&p.image==='product-10.webp'))),...latest].map(p=>[p.id,p.image]));
  function repairArtwork(data){return (Array.isArray(data)?data:[]).map(p=>p&&artworkOverrides.has(p.id)?{...p,image:artworkOverrides.get(p.id)}:p)}
  const collections = {
    sensory:{title:'Sensory Relics',ids:latest.map(p=>p.id)},
    architecture:{title:'Architecture of the Soul',ids:['anatomy-of-eternity','inner-temple','fractured-identity','beyond-the-vessel','silent-witness']},
    artifacts:{title:'Artifacts of Consciousness',ids:['prism-of-existence','divine-frequency','astral-voyager','infinite-resonance','organic-consciousness']},
    beyond:{title:'Beyond Perception',ids:['ego-awakening','liquid-consciousness','ego-ascension']}
  };
  const newIds=collections.sensory.ids, newSet=new Set(newIds), featuredIds=Object.values(collections).flatMap(c=>c.ids);
  const categoryLabel=p=>p.category==='tees'?'Graphic T-shirt':'Graphic hoodie';
  const groupOf=id=>Object.values(collections).find(c=>c.ids.includes(id));
  const money=v=>Number(v).toLocaleString('en-MA',{maximumFractionDigits:2})+' MAD';
  const node=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el};
  const image=(el,src,alt)=>{el.alt=alt||'';el.onerror=()=>{el.onerror=null;el.src='media-unavailable.svg'};el.src=src||'media-unavailable.svg';};
  let heroId='sensory-hypnosis';
  let products=[], byId=new Map(), filter='new', query='', sort='new', limit=10, selected=null, size=null, toastTimer;
  let bag=[];try{const parsed=JSON.parse(localStorage.getItem('chaos-cult-storefront-bag-v1')||'[]');if(Array.isArray(parsed))bag=parsed.filter(x=>x&&typeof x.id==='string'&&typeof x.size==='string'&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99)}catch{}
  function saveBag(){try{localStorage.setItem('chaos-cult-storefront-bag-v1',JSON.stringify(bag))}catch{}}
  function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,2700)}
  function validProducts(data){return(Array.isArray(data)?data:[]).filter(p=>p&&p.active&&p.id&&p.name&&p.image&&['hoodies','tees'].includes(p.category)&&Number.isFinite(Number(p.price))&&Number(p.price)>0)}
  function setProducts(data){
    const rows=new Map(latest.map(p=>[p.id,p]));
    for(const p of repairArtwork(data)){if(p&&p.id)rows.set(p.id,{...(latestById.get(p.id)||{}),...p});}
    products=validProducts([...rows.values()]);byId=new Map(products.map(p=>[p.id,p]));
    bag=bag.filter(x=>byId.has(x.id));saveBag();
    if(!byId.has(heroId)){const first=latest.find(p=>byId.has(p.id))||products[0];if(first)heroId=first.id;}
    setHero(heroId);
    const cover=byId.get('ego-awakening');image($('beyondCover'),cover?.image,cover?.name||'Beyond Perception');
    renderGrid();renderBag();renderFeatured();
    window.CC_CATALOG=products;
    if(typeof window.dispatchEvent==='function' && typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent('cc:catalog',{detail:products}));
  }
  function setHeroView(view){
    const p=byId.get(heroId);if(!p)return;
    const next=p.splitMockup&&['front','back'].includes(view)?view:'both';
    $('heroFrame').dataset.view=next;
    $('heroViews').hidden=!p.splitMockup;
    $('heroImage').alt=p.name+' original '+(next==='both'?'front and back':next)+' mockup';
    document.querySelectorAll('[data-hero-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.heroView===next)));
  }
  function setHero(id){const p=byId.get(id);if(!p)return;heroId=id;image($('heroImage'),p.image,p.name+' original front and back mockup');setHeroView(p.splitMockup?(typeof window.matchMedia==='function'&&window.matchMedia('(min-width: 900px)').matches?'both':'back'):'both');$('heroProductName').textContent=p.name.toUpperCase();document.querySelector('.hero-product').dataset.product=p.id;document.querySelector('.hero-price').firstChild.textContent=money(p.price)+' ';document.querySelectorAll('[data-hero]').forEach(b=>{b.classList.toggle('active',b.dataset.hero===id);b.setAttribute('aria-pressed',String(b.dataset.hero===id));});}
  function sortedRows(){
    let rows=products.filter(p=>filter==='all'||(filter==='new'?newSet.has(p.id):collections[filter]?collections[filter].ids.includes(p.id):p.category===filter));
    if(query)rows=rows.filter(p=>(p.name+' '+(p.description||'')+' '+(groupOf(p.id)?.title||'')).toLowerCase().includes(query));
    const recent=(a,b)=>{const ia=featuredIds.indexOf(a.id),ib=featuredIds.indexOf(b.id);if(ia!==-1||ib!==-1){if(ia===-1)return 1;if(ib===-1)return -1;return ia-ib}return Number(b.position||0)-Number(a.position||0)};
    rows.sort(sort==='price-low'?(a,b)=>Number(a.price)-Number(b.price)||recent(a,b):sort==='price-high'?(a,b)=>Number(b.price)-Number(a.price)||recent(a,b):sort==='name'?(a,b)=>a.name.localeCompare(b.name):recent);
    return rows;
  }
  // Native featured cards appear immediately; the React motion bundle is optional.
  function renderFeatured(){
    const mount=$('featureMount');if(!mount)return;
    const rail=node('div','exhibition-grid');
    for(const id of ['sensory-hypnosis','sensory-venom','sensory-euphoria']){
      const p=byId.get(id);if(!p)continue;
      const wrap=node('div','exhibit-wrap'),button=node('button','exhibit-card');
      button.type='button';button.dataset.product=p.id;button.setAttribute('aria-label','View '+p.name);
      button.style.setProperty('--product-accent',p.accent||'#b9ef42');
      const photo=node('span','exhibit-photo'+(p.splitMockup?' is-split':'')),artwork=node('span','exhibit-artwork'),img=node('img');
      img.loading='lazy';img.decoding='async';image(img,p.image,p.name+(p.splitMockup?' original back mockup':' original mockup'));
      artwork.append(img);photo.append(artwork);
      const meta=node('span','exhibit-meta'),price=node('span','',money(p.price)+' ');
      price.append(node('b','','↗'));meta.append(node('strong','',p.name),price);
      button.append(photo,meta);wrap.append(button);rail.append(wrap);
    }
    mount.replaceChildren(rail);
  }
  function makeCard(p){
    const card=node('article','product-card'),media=node('button','product-media'),img=node('img'),plus=node('span','quick-add','+');
    media.type='button';media.dataset.product=p.id;media.setAttribute('aria-label','View '+p.name);img.loading='lazy';img.decoding='async';image(img,p.image,p.name+(p.splitMockup?' original back mockup':' original mockup'));media.append(img);if(p.splitMockup){media.classList.add('split-mockup');media.style.setProperty('--product-accent',p.accent||'#c2e747');}
    if(newSet.has(p.id))card.style.setProperty('--product-accent',p.accent||'#c2e747');plus.setAttribute('aria-hidden','true');media.append(plus);
    const meta=node('div','product-meta'),title=node('button','product-name',p.name);title.type='button';title.dataset.product=p.id;meta.append(title,node('span','product-price',money(p.price)));
    card.append(media,meta,node('p','product-sub',groupOf(p.id)?.title||categoryLabel(p)));return card;
  }
  function renderGrid(){
    const rows=sortedRows(),grid=$('productGrid');grid.replaceChildren();
    for(const p of rows.slice(0,limit))grid.append(makeCard(p));
    if(!rows.length)grid.append(node('div','empty','No designs match your search. Try another name or category.'));
    $('resultCount').textContent=rows.length+' '+(rows.length===1?'design':'designs')+(rows.length>limit?' · Showing '+Math.min(limit,rows.length):'');
    $('clear').hidden=!query;$('loadMore').hidden=rows.length<=limit;
    document.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});
    $('shopHeading').textContent=collections[filter]?.title||({new:'Sensory Relics.',all:'All clothing.',hoodies:'Graphic hoodies.',tees:'Graphic T-shirts.'}[filter]||'All clothing.');
  }
  function showShop(next,scroll=true){filter=next;query='';$('search').value='';sort='new';$('sort').value='new';limit=10;renderGrid();document.querySelector('.main-nav').classList.remove('open');$('mobileNav').setAttribute('aria-expanded','false');if(scroll)$('shop').scrollIntoView({behavior:'auto',block:'start'});}
  function openProduct(id){
    const p=byId.get(id);if(!p){toast('This design is not currently available.');return}
    selected=p;size=null;$('viewControls').hidden=!p.splitMockup;setView(p.splitMockup?'back':'both');image($('detailImage'),p.image,p.name+' front and back mockup');$('detailCollection').textContent=groupOf(p.id)?.title||categoryLabel(p);$('productTitle').textContent=p.name;$('detailPrice').textContent=money(p.price);$('detailDescription').textContent=p.description||categoryLabel(p)+' by Chaos Cult.';$('addPrice').textContent=money(p.price);$('sizeHint').textContent='Choose your size';$('addBag').disabled=true;
    $('sizeOptions').replaceChildren();for(const s of (p.category==='tees'?['M','L']:['S','M','L','XL','XXL'])){const b=node('button','',s);b.type='button';b.dataset.size=s;b.setAttribute('aria-pressed','false');$('sizeOptions').append(b)}
    if($('bagDialog').open)$('bagDialog').close();if(!$('productDialog').open)$('productDialog').showModal();$('productClose').focus()
  }
  function setView(view){$('detailFrame').dataset.view=view;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));}
  function selectSize(s){size=s;$('sizeHint').textContent='Size '+s+' selected';$('addBag').disabled=false;for(const b of $('sizeOptions').children){b.classList.toggle('selected',b.dataset.size===s);b.setAttribute('aria-pressed',String(b.dataset.size===s))}}
  function addProduct(){
    if(!selected||!size)return;
    const existing=bag.find(x=>x.id===selected.id&&x.size===size);if(existing){existing.qty=Math.min(99,existing.qty+1)}else bag.push({id:selected.id,size,qty:1});
    saveBag();renderBag();$('productDialog').close();$('bagDialog').showModal();toast('Added to your bag')
  }
  function renderBag(){
    const items=$('bagItems'),count=bag.reduce((a,x)=>a+x.qty,0);let total=0;items.replaceChildren();
    $('bagCount').textContent=count;$('bagTitleCount').textContent='('+count+')';
    for(const x of bag){const p=byId.get(x.id);if(!p)continue;total+=Number(p.price)*x.qty;const item=node('article','bag-item'),img=node('img');image(img,p.image,p.name);const info=node('div'),q=node('div','quantity');
      info.append(node('h3','',p.name),node('p','', 'Size '+x.size+' · '+money(p.price)));
      for(const [action,label] of [['minus','−'],['count',String(x.qty)],['plus','+'],['remove','Remove']]){
        if(action==='count'){q.append(node('span','',label));continue}const b=node('button',action==='remove'?'remove':'',label);b.type='button';b.dataset.bagAction=action;b.dataset.id=x.id;b.dataset.size=x.size;b.setAttribute('aria-label',(action==='minus'?'Decrease quantity':action==='plus'?'Increase quantity':'Remove')+' for '+p.name+' size '+x.size);q.append(b)
      }info.append(q);item.append(img,info);items.append(item)
    }
    if(!count)items.append(node('p','bag-empty','Your bag is empty. Explore the collection to add a design.'));
    $('subtotal').textContent=money(total);$('reviewOrder').disabled=!count;
  }
  function changeBag(action,id,s){const index=bag.findIndex(x=>x.id===id&&x.size===s);if(index<0)return;const x=bag[index];if(action==='remove'||(action==='minus'&&x.qty<=1))bag.splice(index,1);else if(action==='minus')x.qty--;else if(action==='plus')x.qty=Math.min(99,x.qty+1);saveBag();renderBag()}
  function orderSummary(){
    const lines=['Hello Chaos Cult! I would like to order:'];let total=0;for(const x of bag){const p=byId.get(x.id);if(!p)continue;const cost=Number(p.price)*x.qty;total+=cost;lines.push(x.qty+' × '+p.name+' / '+x.size+' / '+money(cost))}
    lines.push('Subtotal: '+money(total),'Please confirm size availability, delivery and final total.');return lines.join('\n')
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.hero)setHero(b.dataset.hero);else if(b.dataset.heroView)setHeroView(b.dataset.heroView);else if(b.dataset.view)setView(b.dataset.view);else if(b.dataset.shop)showShop(b.dataset.shop);else if(b.dataset.filter)showShop(b.dataset.filter,false);else if(b.dataset.collection)showShop(b.dataset.collection);else if(b.dataset.product)openProduct(b.dataset.product);else if(b.dataset.bagAction)changeBag(b.dataset.bagAction,b.dataset.id,b.dataset.size);else if(b.closest('#sizeOptions')&&b.dataset.size)selectSize(b.dataset.size);
  });
  $('search').addEventListener('input',()=>{query=$('search').value.trim().toLowerCase();limit=10;if(filter!=='all')filter='all';renderGrid()});
  $('sort').addEventListener('change',()=>{sort=$('sort').value;limit=10;renderGrid()});
  $('clear').addEventListener('click',()=>{$('search').value='';query='';limit=10;renderGrid()});
  $('loadMore').addEventListener('click',()=>{limit+=10;renderGrid()});
  $('searchOpen').addEventListener('click',()=>{showShop('all');$('search').focus({preventScroll:true})});
  $('mobileNav').addEventListener('click',()=>{const open=document.querySelector('.main-nav').classList.toggle('open');$('mobileNav').setAttribute('aria-expanded',String(open))});
  $('productClose').addEventListener('click',()=>$('productDialog').close());
  $('zoomOpen').addEventListener('click',()=>{if(!selected)return;image($('zoomImage'),selected.image,selected.name+' full mockup');$('zoomDialog').showModal()});
  $('zoomClose').addEventListener('click',()=>$('zoomDialog').close());
  $('addBag').addEventListener('click',addProduct);
  $('bagOpen').addEventListener('click',()=>{renderBag();$('bagDialog').showModal()});
  $('bagClose').addEventListener('click',()=>$('bagDialog').close());
  $('continueShopping').addEventListener('click',()=>$('bagDialog').close());
  $('reviewOrder').addEventListener('click',()=>{if(!bag.length)return;$('orderText').textContent=orderSummary();$('sendOrder').disabled=false;$('bagDialog').close();$('orderDialog').showModal()});
  $('sendOrder').addEventListener('click',()=>{if(!bag.length)return;window.open('https://wa.me/'+orderPhone+'?text='+encodeURIComponent(orderSummary()),'_blank','noopener,noreferrer');});
  $('orderClose').addEventListener('click',()=>$('orderDialog').close());
  $('copyOrder').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(orderSummary());toast('Order summary copied')}catch{const r=document.createRange();r.selectNodeContents($('orderText'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);toast('Select and copy the order summary')}});
  for(const id of ['productDialog','bagDialog','orderDialog','zoomDialog']){const d=$(id);d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}
  const snapshot=window.DEMO_CATALOG||[];setProducts(snapshot);
  // Read-only catalogue; orders are requested directly via WhatsApp. No stock or order writes.
  if(window.CC?.read)CC.read('products',snapshot).then(data=>{if(Array.isArray(data))setProducts(data)}).catch(()=>{});
})();

