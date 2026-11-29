import {encodeHyaResourcePack} from '@haiyue/animation-spec';
import {HYA_PARSE_OPTIONS} from '../src/hya-format.ts';
import {mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect,presetOf,fidelityOf,representationOf} from '../src/compiler/index.ts';
import {instantiateNativeRaster,fixedTime} from './native-weather-node.mjs';
import {encodePng,pngUri} from '../src/compiler/png.ts';
import {thumbnailSvg} from '../src/compiler/thumbnail.ts';
import {bundle} from '../src/export.ts';
const compiled=EFFECTS.map(e=>compileEffect(e));const entries=[];
for(const c of compiled){const dir='assets/'+c.effect.category;await mkdir(dir,{recursive:true});const name=c.effect.id.split('/')[1];
  if(c.effect.nativeBackend){const component=c.document.nodes[0].components![0] as import('@haiyue/animation-spec').AnimationProceduralRasterComponent,raster=await instantiateNativeRaster(component);c.poster=pngUri(encodePng(component.size[0],component.size[1],raster.render(fixedTime(Math.floor(c.effect.posterTime*component.frameRate),component.frameRate)),true));}
  await writeFile(`${dir}/${name}.hya`,new Uint8Array(c.binary));await writeFile(`${dir}/${name}.preset.json`,JSON.stringify(presetOf(c),null,2)+'\n');await writeFile(`${dir}/${name}.svg`,thumbnailSvg(c.document,c.effect.posterTime,true,c.poster));
  entries.push({id:c.effect.id,name:c.effect.name,category:c.effect.category,batch:c.effect.batch??1,file:c.effect.id+'.hya',thumbnail:c.effect.id+'.svg',bytes:c.binary.byteLength,sha256:createHash('sha256').update(new Uint8Array(c.binary)).digest('hex'),representation:representationOf(c.effect),fidelity:fidelityOf(c.effect,c.parameters,c.actorImage),duration:c.document.duration,loop:c.effect.loop,nodes:c.document.nodes.length,tracks:c.document.tracks?.length,events:c.cues});
}
async function fingerprint(base:URL,relative=''):Promise<{sha256:string;files:number}>{
  for(let attempt=0;attempt<3;attempt++){
  try{
  const paths:string[]=[];
  async function walk(dir:string){for(const entry of await readdir(new URL(dir,base),{withFileTypes:true})){const path=dir+entry.name;if(entry.isDirectory())await walk(path+'/');else if(/\.(?:js|ts|wgsl|json)$/.test(path)&&!path.endsWith('.d.ts'))paths.push(path);}}
  await walk(relative);paths.sort();const hash=createHash('sha256');for(const path of paths){hash.update(path);hash.update('\0');hash.update(await readFile(new URL(path,base)));hash.update('\0');}return {sha256:hash.digest('hex'),files:paths.length};
  }catch(error){if((error as {code?:string}).code!=='ENOENT'||attempt===2)throw error;await delay(750);}
  }
  throw new Error('Local dependency build is not stable; rerun generation after it finishes.');
}
const localPackages=['engine','animation-spec','extensions'];const dependencies=[];
for(const name of localPackages){const base=new URL(`../../Engine/${name}/`,import.meta.url);const pkg=JSON.parse(await readFile(new URL('package.json',base),'utf8'));dependencies.push({name:pkg.name,version:pkg.version,source:await fingerprint(base,'src/'),dist:await fingerprint(base,'dist/')});}
const ui=new URL('../../UI/',import.meta.url);dependencies.push({name:'@haiyue/ui',version:JSON.parse(await readFile(new URL('package.json',ui),'utf8')).version,source:await fingerprint(ui,'src/'),dist:await fingerprint(ui,'dist/')});
await writeFile('assets/catalog.json',JSON.stringify({format:'hya-gallery-library',version:1,effects:entries},null,2)+'\n');await writeFile('assets/library.zip',bundle(compiled));await writeFile('assets/library.hyap',new Uint8Array(encodeHyaResourcePack(compiled.map(c=>({id:c.effect.id,data:c.binary})),HYA_PARSE_OPTIONS)));await writeFile('docs/local-dependencies.json',JSON.stringify({dependencies},null,2)+'\n');
console.table(entries.map(({id,bytes,nodes,tracks})=>({id,bytes,nodes,tracks})));console.log(`Generated ${compiled.length} binary HYA assets, presets, thumbnails and library.zip`);
