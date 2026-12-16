// Build the React visual layer while retaining all existing static routes/assets.
import { build } from 'vite';
import { rm, mkdir, readdir, cp } from 'node:fs/promises';
import { resolve } from 'node:path';
const root=process.cwd(), out=resolve(root,'dist');
await rm(out,{recursive:true,force:true}); await mkdir(out,{recursive:true});
const ignored=new Set(['dist','node_modules','v4','package.json','package-lock.json','vercel.json','metal-art','liquid-metal.css','liquid-metal.js','vite.config.js','README.md','LIQUID-METAL-DEMO.md','ACID-REALITY.md','test-storefront-production.cjs']);
for(const item of await readdir(root,{withFileTypes:true})){
  if(item.name.startsWith('.')||ignored.has(item.name)||item.name.endsWith('.md')||item.name.endsWith('.zip')||item.name.endsWith('.cjs'))continue;
  await cp(resolve(root,item.name),resolve(out,item.name),{recursive:true,dereference:true});
}
await build({configFile:false,root,define:{'process.env.NODE_ENV':JSON.stringify('production')},esbuild:{jsx:'automatic'},build:{target:'es2020',outDir:resolve(out,'v4-build'),emptyOutDir:true,lib:{entry:resolve(root,'v4/entry.jsx'),formats:['es'],fileName:()=> 'v4.js',cssFileName:'v4'},minify:true,sourcemap:false}});
await cp(resolve(root,'v4/vendor/LICENSE.md'),resolve(out,'v4-build/REACT-BITS-LICENSE.txt'));
