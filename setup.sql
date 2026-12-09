create table public.products (id text primary key,name text not null,image text not null,accent text default '#ff70bf',focus jsonb default '[50,50,50,50]',description text default '',category text not null check(category in ('hoodies','tees')),price numeric not null check(price>=0),active boolean default true,position integer default 0);
create table public.media (id text primary key,title text not null,url text not null,kind text not null check(kind in ('video','image','link')),product_id text,active boolean default true,position integer default 0);
create table public.store_admins (user_id uuid primary key references auth.users(id));
alter table public.store_admins enable row level security;
create policy own_admin on public.store_admins for select to authenticated using (user_id=auth.uid());
alter table public.products enable row level security;
create policy public_read on public.products for select using (active);
create policy admin_all on public.products for all to authenticated using (exists(select 1 from public.store_admins where user_id=auth.uid())) with check (exists(select 1 from public.store_admins where user_id=auth.uid()));
alter table public.media enable row level security;
create policy public_read on public.media for select using (active);
create policy admin_all on public.media for all to authenticated using (exists(select 1 from public.store_admins where user_id=auth.uid())) with check (exists(select 1 from public.store_admins where user_id=auth.uid()));
insert into storage.buckets(id,name,public) values ('cult-media','cult-media',true) on conflict do nothing;
create policy cult_upload on storage.objects for insert to authenticated with check(bucket_id='cult-media' and exists(select 1 from public.store_admins where user_id=auth.uid()));
insert into public.products values ('original-00','The Fallen Seraph Hoodie','assets/art-10.webp','#ff3df0','[22, 50, 72, 50]','Bone-white wings and a watching eye. The signature Chaos Cult drop.','hoodies',280,true,0);
insert into public.products values ('original-01','Devil Cherub Hoodie','assets/art-04.webp','#ff2a3d','[25, 50, 72, 50]','Barbed lettering up front, a crimson cherub devil on the back.','hoodies',280,true,1);
insert into public.products values ('original-02','Machine Heresy Hoodie','assets/art-13.webp','#ff3b3b','[18, 30, 48, 30]','Chrome ribcage and red spine running down the sleeves.','hoodies',280,true,2);
insert into public.products values ('original-03','Acid Heresy Hoodie','assets/art-01.webp','#b6ff00','[30, 48, 70, 48]','Toxic lime thorns and a hooded reaper. Limited run.','hoodies',280,true,3);
insert into public.products values ('original-04','Mystery Acid Hoodie','assets/art-07.webp','#ff9a1f','[20, 35, 47, 35]','Psychedelic all-seeing temple in full DTF colour.','hoodies',280,true,4);
insert into public.products values ('original-05','Biochemical Hoodie','assets/art-14.webp','#9dff00','[25, 50, 72, 50]','Neon green biohazard skull with a hazard-ring halo.','hoodies',280,true,5);
insert into public.products values ('original-06','Purple Reaper Hoodie','assets/art-09.webp','#b44dff','[23, 50, 73, 50]','A cloaked reaper holding the world, lit by violet lightning.','hoodies',280,true,6);
insert into public.products values ('original-07','Zoro Asura Hoodie','assets/art-02.webp','#a855f7','[25, 45, 72, 45]','Three-sword asura on the back, storm purple all around.','hoodies',280,true,7);
insert into public.products values ('original-08','Rononoa Zoro Hoodie','assets/art-11.webp','#7dff3a','[25, 28, 72, 28]','Green lightning and kanji with the swordsman at full rage.','hoodies',280,true,8);
insert into public.products values ('original-09','Sleep Token Hoodie','assets/art-15.webp','#ff5a7a','[25, 50, 75, 50]','A sword arch sigil in dusk red. Quiet, heavy, ritual.','hoodies',280,true,9);
insert into public.products values ('original-10','Ultra Velum Hoodie','assets/art-06.webp','#c24dff','[20, 28, 50, 28]','Veiled hood, sleeve thorns and a coiled serpent crest.','hoodies',280,true,10);
insert into public.products values ('original-11','Post Human Hoodie','assets/art-03.webp','#ff4040','[25, 50, 73, 50]','Red-threaded skeleton print on a clean black body.','hoodies',280,true,11);
insert into public.products values ('original-12','Cosmic Ascension Hoodie','assets/art-08.webp','#3da5ff','[25, 30, 72, 30]','A glowing blue figure rising through a red sunburst.','hoodies',280,true,12);
insert into public.products values ('original-13','Crimson Chaos Hoodie','assets/art-12.webp','#ff2d55','[27, 50, 75, 50]','Blood-red heavyweight with icy blue star spikes.','hoodies',280,true,13);
insert into public.products values ('original-14','Electric Vine Hoodie','assets/art-05.webp','#b84dff','[22, 32, 48, 32]','Violet vines crawl the sleeves and hood. Full set.','hoodies',280,true,14);
insert into public.products values ('original-15','FALLEN ORACLE','assets/art-16.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,15);
insert into public.products values ('original-16','HOUND OF RUIN','assets/art-17.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,16);
insert into public.products values ('original-17','AZURE MOURNING','assets/art-18.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,17);
insert into public.products values ('original-18','CHROME RELIQUARY','assets/art-19.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,18);
insert into public.products values ('original-19','RUBY MASK','assets/art-20.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,19);
insert into public.products values ('original-20','OUROBOROS HOUND','assets/art-21.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,20);
insert into public.products values ('original-21','SAINT OF NOISE','assets/art-22.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,21);
insert into public.products values ('original-22','CHROME DOGS','assets/art-23.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,22);
insert into public.products values ('original-23','BLOOD CATHEDRAL','assets/art-24.webp','#ff70bf','[50, 50, 50, 50]','240 GSM · 100% cotton · oversized','tees',200,true,23);

update public.products set price=case when category='hoodies' then 280 else 200 end;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdUmFa7KzoR','Ruby Daemon','https://scontent-mad2-1.cdninstagram.com/v/t51.82787-15/811792343_18099519272161457_7812488088973013287_n.webp?_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4Njk3OTA2ODQwNDUxMzI5Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fMCJ9&_nc_ohc=KnAp7Edh3iwQ7kNvwF0fvUh&_nc_oc=AdpiChVvrSrFtkUYkgE186Fi-jl_K4QML2oYfKKHp5GOnCaV5JBVwyyTO8LYfFf1m1W0ipsLL2obH4M4S6dde5RD&_nc_zt=23&_nc_ht=scontent-mad2-1.cdninstagram.com&_nc_gid=EDrUbmifvdilq9M5NwNlMA&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQW0E31gqvekDxnZ1RMPOaNPNU9u8XT8D8tjCkenU8bsYw&oe=6B1FA1BC','#ff70bf','[50, 50, 50, 50]','RUBY DAEMON 

The mask chose you.

240 GSM oversized tee.
Limited pieces.
Designed in Casablanca 🇲🇦

#ChaosCult #Casablanca #Tshirt','tees',200,false,24) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdsG8aZCtTC','Celestial Order','https://scontent-cdg4-1.cdninstagram.com/v/t51.82787-15/823153309_18101707148161457_6690831171945660918_n.webp?_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=Mzk5MzU5NjczODEwMTAzMTIyMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5BSCJ9&_nc_ohc=DeWEFpsgv4sQ7kNvwGQP4l0&_nc_oc=AdobqIybxZIl2fgX_FlPh-3ghJAykKPi1CL2Nt1XYu1yoBbLZM51FXKcf-zxdhY6E0uSlET6a5aoqKQjFFVqvJjp&_nc_zt=23&_nc_ht=scontent-cdg4-1.cdninstagram.com&_nc_gid=kLyYCHrSCTDcXXnHAoxK7g&_nc_ss=70b8c&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQVj728O_Grr_ohS1Ly4FSTK3eB5FBXIrfOwzxrd5Ptlbw&oe=6B1FB172','#ff70bf','[50, 50, 50, 50]','CELESTIAL ORDER
Twelve signs. One cycle. No escape.
A collision of zodiac symbolism, tarot and sacred ornament.

CHAOS CULT®
Oversized • 240 GSM cotton
M / L — 200 MAD
Free delivery Casablanca🇲🇦','tees',200,true,25) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdNGYavirAk','Fallen Moon','https://scontent-cdg4-1.cdninstagram.com/v/t51.82787-15/807843622_18098591201161457_3313774624546559868_n.webp?_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NDg2ODMyODI4NTU3Njg0MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fOCJ9&_nc_ohc=UwAnOmNYmC4Q7kNvwGmqWHR&_nc_oc=Adp-k6QaLJQtld9lQw-S45RKRfFooAjRyY2ggR1ZcIwEMTDC5houbpO1UdoA1uwjBVRU-3fhfj5ie-6WpMR1KpiE&_nc_zt=23&_nc_ht=scontent-cdg4-1.cdninstagram.com&_nc_gid=g7h08_jP10bY9b9RqhAzlg&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQUQ24CVu6UlaPOuJiaKE5wnp-Zyzcc5LyDYTS8pXv7YEQ&oe=6B1F9013','#ff70bf','[50, 50, 50, 50]','**FALLEN MOON — CC 002**

Not every fallen angel seeks redemption.

Cold chrome, lunar darkness and wings forged beneath a dying moon.

• Premium 220 GSM cotton
• Oversized silhouette
• High-definition graphic print
• Limited Drop 001 release
• Designed in Casablanca 🇲🇦

**ART WEARS REBELLION.**

#ChaosCult #FallenMoon #MoroccanStreetwear #Casablanca #tshirt','tees',200,true,26) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdR_Yhpq_My','Anubis Oracle','https://instagram.fmxp6-1.fna.fbcdn.net/v/t51.82787-15/811170303_18099245924161457_6377094815442525564_n.webp?_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NjI0NTkwNzUyOTg1NTc5NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fMCJ9&_nc_ohc=aBZ_01Qbyn4Q7kNvwFXwRlY&_nc_oc=AdqS5MS8BMjnS_gUz1Colh5o5xZSc3ryOpkms0_NP5o_-mpjolnzBC4D725guIoaHTgIBDIxezG26iu0DbcTZvoO&_nc_zt=23&_nc_ht=instagram.fmxp6-1.fna&_nc_gid=6y9qw0MGnUVyrKwVP5BFqw&_nc_ss=70389&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQUXgeU6dXQ4rXOJ4-W65SWNoNEHv5iMwx3g0LBOUNePmw&oe=6B1F8DE8','#ff70bf','[50, 50, 50, 50]','ANUBIS ORACLE — CC 006

Every soul meets the scales.

Anubis stands between worlds—the silent judge, guardian of the dead and keeper of the final passage.

• Premium 220 GSM cotton
• Oversized silhouette
• Front and back DTF print
• Only 3 pieces available
• Designed in Casablanca 🇲🇦

**DROP 002 — EGYPTIAN ORACLES**

The heart reveals everything.
**Enter the Cult.**

#ChaosCult #AnubisOracle #Drop002 #MoroccanStreetwear #Casablanca','tees',200,true,27) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DgkfdFQIltL','Untitled hoodie post','https://scontent-mxp1-1.cdninstagram.com/v/t51.82787-15/944779293_18117589379161457_4155871032922322038_n.webp?_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=NDA0NTQ5NjcwMzIzMTYxMzc3MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fMCJ9&_nc_ohc=I5j6B26ZblsQ7kNvwFjgmWY&_nc_oc=AdqYpZaEo89m9IZ8TBSE3azo3o7xty8kzdsac1HSzG4GLRkB6y5sLjgh6rFFnsLjaVo&_nc_zt=23&_nc_ht=scontent-mxp1-1.cdninstagram.com&_nc_gid=GEQxt6TLIbi5grOFFCE9pg&_nc_ss=70b8c&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQUwF7UPwQR9YMNRtI46Oy7X7iyKxVNQHOwEO0_L0zvfjQ&oe=6B1F8A63','#ff70bf','[50, 50, 50, 50]','Instagram apparel showcase.','hoodies',280,false,28) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdNFB0pCg1z','Duality Gate','https://scontent-fra5-1.cdninstagram.com/v/t51.82787-15/807949627_18098589728161457_1056897662359010227_n.webp?_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NDg2MDg5NDIyNTY0MzMxOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fOF42ZSJ9&_nc_ohc=kDI-7dTLj9wQ7kNvwFmfVMP&_nc_oc=AdpeO1pUDmj0HF9_7s6j35114FsWVtWiDtuw7-IZXUGaJUtQkBZG3jzMb7yaecwN1abnS7YM10cGcQmthG8gNSj5&_nc_zt=23&_nc_ht=scontent-fra5-1.cdninstagram.com&_nc_gid=RBabzp9YhR0aaAlMFfbJ7A&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQVHDiIrBWS1TS4UyftP5jBtqiXsGoQMSfP6U-RJ7Dd5SA&oe=6B1F9C85','#ff70bf','[50, 50, 50, 50]','**DUALITY GATE — CC 001**

Between light and ruin.
Between order and chaos.

The first piece from **CELESTIAL RUIN**.

• Premium 220 GSM cotton
• Oversized silhouette
• High-definition graphic print
• Limited Drop 001 release
• Designed in Casablanca 🇲🇦

You didn’t find the Cult.
**The Cult found you.**

#ChaosCult #CelestialRuin #MoroccanStreetwear #Casablanca #tshirt','tees',200,true,29) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdUmy8OKLQI','Chrome Angel','https://instagram.fjpa11-1.fna.fbcdn.net/v/t51.82787-15/811792342_18099521561161457_6379752152554993955_n.webp?_nc_cat=100&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4Njk4MjE5NjUzMzA0ODMyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMi5fMCJ9&_nc_ohc=3uPF7QCUGTsQ7kNvwEwlUo8&_nc_oc=AdqCJzmB7qZj1hZYimnIr0PfhrhgDYZG0UU4_1a0re4j8o_MMaThS4Smh1jlq805hlSrX4n3XSjB4EZp5UtH35Ik&_nc_zt=23&_nc_ht=instagram.fjpa11-1.fna&_nc_gid=avkhbtbDRQDfDCPbKycyRQ&_nc_ss=70b8c&_nc_ct=FQQlABUILDwVCBUCJQQAAAA&oh=00_AQXhYoUDNf9zzNE3cJxYZVubeEDrhsbJNOOqVL8gbK9s4A&oe=6B1FB868','#ff70bf','[50, 50, 50, 50]','CHROME ANGEL

Forged in chrome.
Lit by blue fire.

240 GSM oversized tee.
Limited pieces.
Designed in Casablanca 🇲🇦

#ChaosCult #MoroccanStreetwear #UndergroundFashion','tees',200,false,30) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdsHfYXij83','Elemental Man','https://scontent-icn2-1.cdninstagram.com/v/t51.82787-15/821175916_18101707436161457_8921330793766956153_n.webp?_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=Mzk5MzU5ODIwMTM0MjY1MTcyNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5BSCJ9&_nc_ohc=uLWfvBEXfu0Q7kNvwHcowe2&_nc_oc=Adqud8BMABIQsTSIbrHzgXBCkBVmuBN-TTvNv7PpIYvG4mMB_n_B0ADtcJWuXRm8Z7k&_nc_zt=23&_nc_ht=scontent-icn2-1.cdninstagram.com&_nc_gid=yjh6suRYlne8spP8-aCLiw&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQVBI42vCrIKwrTDju5wH6mX-Mfl18UBxaMteZsY4vIHIA&oe=6B1FAD01','#ff70bf','[50, 50, 50, 50]','ELEMENTAL MAN
Flesh between opposing forces.
Fire. Water. Earth. Air.
Balance is just controlled chaos.

CHAOS CULT®
Oversized • 240 GSM cotton
M / L — 200 MAD
Free delivery Casablanca🇲🇦
DM to order.','tees',200,true,31) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdR-nGKqxtY','Sekhmet Oracle','https://instagram.fssz1-1.fna.fbcdn.net/v/t51.82787-15/811266958_18099244643161457_4308956668697596658_n.webp?_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NjI0MjUxMDc2NDMxNzUyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fMCJ9&_nc_ohc=-MpgT8VlGPEQ7kNvwEpcetp&_nc_oc=AdpIKk4j5elTtkEFJPGuIIN6zqpI0-nv2Nx1TqfIA2ozsC5T04KTBCQ-3sn5lDPEjko&_nc_zt=23&_nc_ht=instagram.fssz1-1.fna&_nc_gid=xUcqYFXO3s7vjwJDrDHiyQ&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQXzi9vehIfe_E66hsXzsozLzW_I1xlMO96sZxoQPzv3Sg&oe=6B1FA611','#ff70bf','[50, 50, 50, 50]','SEKHMET ORACLE — CC 005

She carries the fury of the sun.

A sacred lioness crowned by serpents—born to protect, destroy and restore the balance.

• Premium 220 GSM cotton
• Oversized silhouette
• Front and back DTF print
• Only 3 pieces available
• Designed in Casablanca 🇲🇦

**DROP 002 — EGYPTIAN ORACLES**

Power does not ask permission.
It awakens.

#ChaosCult #MoroccanStreetwear #Casablanca #LimitedDrop #Tshirt','tees',200,true,32) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdUnZSHqRdo','Edo Tensei','https://instagram.fbio6-1.fna.fbcdn.net/v/t51.82787-15/812315170_18099522788161457_4684976453951398081_n.webp?_nc_cat=111&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4Njk4NDgzMTM4NjQ1Nzk2MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fMCJ9&_nc_ohc=mLGtDGT2Yg0Q7kNvwHZHORl&_nc_oc=AdoTwTdvgUAFGBn9RuxDbLTSr2RoBLNIQpBx1XiMkGDpjFZPDIqqrFNjwlpZhUb8sSI&_nc_zt=23&_nc_ht=instagram.fbio6-1.fna&_nc_gid=D0D9TvaqZ24wpmlG5iVsNg&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQUlNe43EbQ1rzbqG7swlp_20CFBf2wjCM0QZCuW-rsRxg&oe=6B1FBFD0','#ff70bf','[50, 50, 50, 50]','EDO TENSEI 

Chrome, violet, and chaos.

240 GSM oversized tee.
Limited pieces.
Designed in Casablanca 🇲🇦

#ChaosCult #MoroccanStreetwear','tees',200,true,33) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdsHuJPio8A','Beyond the Veil','https://scontent-ord5-2.cdninstagram.com/v/t51.82787-15/821570286_18101708162161457_1664155198494619110_n.webp?_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=Mzk5MzYwMDcyNzE2MDg3MzQzMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5BSCJ9&_nc_ohc=w8_Xkg3bic4Q7kNvwEjCNVm&_nc_oc=Adq26loDXJB-mpX12A5XG7dp_CJy18jYl7HxmlWVTMG6LtPbkcljjI5jjBzw_Z5-coeDlGX_JuLJ2dHN3JS6t_3k&_nc_zt=23&_nc_ht=scontent-ord5-2.cdninstagram.com&_nc_gid=fj1OVMmS2hDaiG3mVNGuBw&_nc_ss=70b8c&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQUvieN-pveYiNyFToGeYwtDeMC5qa0GKK3OrT9taLay3w&oe=6B1FB2D5','#ff70bf','[50, 50, 50, 50]','BEYOND THE VEIL
What we see is only the surface.
Pull back the veil. 

CHAOS CULT®
Oversized • 240 GSM cotton
M / L — 200 MAD
Free delivery 🇲🇦
DM to order.','tees',200,true,34) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdR-AReqygB','Horus Oracle','https://scontent-ams2-1.cdninstagram.com/v/t51.82787-15/811267008_18099242348161457_1017362163889199717_n.webp?_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NjIzOTg0Mjg1MTQzMjQ0OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMy5fMCJ9&_nc_ohc=w7EG9nY-wVoQ7kNvwGipDt_&_nc_oc=AdoLADEJ9O0aFsnoMiRnbfQwC0Dn2BaWMW-k2RYI2pzsWcbnHmCwdbJAllqAMsUfluuzS7pNn1gyopN7b23Nuayu&_nc_zt=23&_nc_ht=scontent-ams2-1.cdninstagram.com&_nc_gid=uDqUlaV2cen8mdnavkXziA&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUCJQQAAAA&oh=00_AQVn7BQmOKq1B4VaGRxV4_qDNUdEFTZfTGxEM4BwWf3f2g&oe=6B1F95B5','#ff70bf','[50, 50, 50, 50]','HORUS ORACLE — CC 004

The eye above sees what remains hidden.

Forged in obsidian and ancient gold, Horus rises as the guardian of vision, power and the eternal sky.

• Premium 220 GSM cotton
• Oversized silhouette
• Front and back DTF print
• Only 3 pieces available
• Designed in Casablanca 🇲🇦

DROP 002 — EGYPTIAN ORACLES

You didn’t find the Cult.
The Cult found you.

#ChaosCult #Horus #MoroccanStreetwear #Casablanca #UndergroundFashion','tees',200,true,35) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-Dee74hXNnsp','Fear Inoculum — TOOL','https://scontent-mrs2-1.cdninstagram.com/v/t51.71878-15/846964752_1897427744552572_8602116994939621926_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=101&_nc_map=urlgen_bucketless&ig_cache_key=NDAwNzkwNDA4NzI2NDA5OTExMzk2OTQ4NDg0NTYxODA0Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRyLjY0MC5zZHIudmlkZW9fdXNlcl9zZWxlY3RlZF90aHVtYm5haWwuQzMuSyJ9&_nc_ohc=Wo0iMjhcwa4Q7kNvwEimF5y&_nc_oc=Adqd9lQU9lb0ChxEVMJOgb2eQh3mESiLDphDSEIMoFvkcWNxn8NMBXPn9wTKerRfenBcc-K8MzloOEggxWwHHL4m&_nc_zt=23&_nc_ht=scontent-mrs2-1.cdninstagram.com&_nc_gid=S6f_tqeUD3frFcndoJZx_Q&_nc_ss=70b8c&_nc_ct=FQQlABUKLDwVCBUOJQQAAAA&oh=00_AQXLKWCvw-mL2yuLYJ3GycKK2-KvQecA-nJYXVtBbXoGOg&oe=6B1F9ABD','#ff70bf','[50, 50, 50, 50]','FEAR INOCULUM ☠️

NOT MADE FOR THE MASSES.

⚜️ TOOL — Fear Inoculum Hoodie
🖤 Limited Drop | Morocco 🇲🇦
📩 DM to order

#TOOL #FearInoculum #MetalMaroc #StreetwearMaroc','hoodies',280,true,36) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-DdNHKFWinzM','Be Not Afraid','https://instagram.fsyd7-1.fna.fbcdn.net/v/t51.82787-15/807727288_18098592449161457_2756699435301886191_n.webp?_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=Mzk4NDg3MjMwMTM5ODYyMTIyNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMi5fOCJ9&_nc_ohc=tddoyDlN5M8Q7kNvwHd2vvV&_nc_oc=AdqG9RcwsdHyi2lUusRFgOzrZI4yIAPqq5Oe9vY0eFtrZraelTZY0xEXUyGNi9P6VQ0&_nc_zt=23&_nc_ht=instagram.fsyd7-1.fna&_nc_gid=zJPYL1JM1Mm0k9-A9us9OA&_nc_ss=70789&_nc_ct=FQQlABUILDwVCBUCJQQAAAA&oh=00_AQW9CXA5qQNhQLD2KhJ0bhX4NxUNMscxpEpQcX5_jQnqOw&oe=6B1F93A7','#ff70bf','[50, 50, 50, 50]','**BE NOT AFRAID — CC 003**

The divine was never meant to look human.

A celestial guardian rendered in silver, ancient gold and sacred symmetry.

• Premium 220 GSM cotton
• Oversized silhouette
• High-definition graphic print
• Limited Drop 001 release
• Designed in Casablanca 🇲🇦

**BE NOT AFRAID. ENTER THE CULT.**

#ChaosCult #CelestialRuin #BeNotAfraid #MoroccanStreetwear #Casablanca','tees',200,true,37) on conflict (id) do nothing;
insert into public.products (id,name,image,accent,focus,description,category,price,active,position) values ('ig-product-De77PsmKhMH','Predator custom order','https://scontent-icn2-1.cdninstagram.com/v/t51.71878-15/867049189_28577421928623695_7210971232513246327_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=104&_nc_map=urlgen_bucketless&ig_cache_key=NDAxNjA2NDA1NjE1MjE2NzE3NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNMSVBTLnhwaWRyLjY0MC5zZHIudmlkZW9fZmlyc3RfZnJhbWVfdGh1bWJuYWlsLkMzLl9LIn0%3D&_nc_ohc=pq2fTG7mRxwQ7kNvwEBXdWd&_nc_oc=AdqdEqm2aBCipc0RMoozg-UlhHkmew_LNkQRn9sLH7Etl-Nu04QiyJsYqsM6hrEjNsY&_nc_zt=23&_nc_ht=scontent-icn2-1.cdninstagram.com&_nc_gid=NcmuJk6n17cAWQSLh9OYbA&_nc_ss=70789&_nc_ct=FQQlABUKLDwVCBUKJQQAAAA&oh=00_AQXa5cjT65iIMyC9ALTprS4TCy5cJkZ8xW43QmW9AKeigQ&oe=6B1F9DB3','#ff70bf','[50, 50, 50, 50]','Custom order
#moroccanstreetwear #DTF #tshirt #Predator','tees',200,false,38) on conflict (id) do nothing;
