import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect} from '../src/compiler/index.ts';
import {lightningReference} from './native-lightning-reference.mjs';
import {instantiateNativeRaster,fixedTime} from './native-weather-node.mjs';
import {encodePng} from '../src/compiler/png.ts';
const effects=EFFECTS.filter(e=>e.category==='lightning'),output='.artifacts/native-lightning',custom={width:22,height:32,runs:[{x:7,y:0,w:8,h:7,color:'#ffddaa'},{x:3,y:8,w:16,h:10,color:'#aabbff'},{x:3,y:18,w:5,h:14,color:'#448899'},{x:14,y:18,w:5,h:14,color:'#448899'}]};
await mkdir(output,{recursive:true});const report={startedAt:new Date().toISOString(),upstream:'5294518ce7c72e48b6100a744596e0acf57f2826',checks:[]};
const sourceFiles=['native/lightning/manifest.json','src/compiler/lightning-native.ts','src/compiler/lightning-programs.ts','src/lightning-meta.ts','src/compiler/lightning-source.js','scripts/native-lightning-reference.mjs','scripts/native-lightning-acceptance.mjs','src/compiler/ice-input.ts','src/compiler/ice-actor.js','vendor/pixelfx/UPSTREAM.json'];
const fingerprints=async()=>Object.fromEntries(await Promise.all(sourceFiles.map(async f=>[f,createHash('sha256').update(await readFile(f)).digest('hex')])));report.sourceHashes=await fingerprints();
for(const effect of effects){for(const variant of ['default','edited',...(['electrified','charge-up','thunderclap'].includes(effect.id.split('/')[1])?['custom-silhouette']:[])]){const parameters=variant==='default'?{}:{seed:73,light:.65,palette4:'#ff66bb'},actorImage=variant==='custom-silhouette'?custom:undefined,c=compileEffect(effect,parameters,actorImage),s=lightningReference(effect.id,c.parameters,actorImage),r=await instantiateNativeRaster(c.document.nodes[0].components[0]);let differentChannels=0,max=0,ms=0;const samples=[];
 for(let i=0;i<s.frameCount;i++){if(i)s.fx.update(1/30);const b=s.render(),start=performance.now(),a=r.render(fixedTime(i));ms+=performance.now()-start;assert.equal(a.length,b.length);for(let j=0;j<a.length;j++){const d=Math.abs(a[j]-b[j]);if(d){differentChannels++;max=Math.max(max,d);}}if([0,Math.floor(effect.posterTime*30),Math.floor(s.frameCount*.5),s.frameCount-1].includes(i)){await writeFile(`${output}/${effect.id.split('/')[1]}-${variant}-${i}-hya.png`,encodePng(s.size[0],s.size[1],a,true));await writeFile(`${output}/${effect.id.split('/')[1]}-${variant}-${i}-original.png`,encodePng(s.size[0],s.size[1],b,true));samples.push(i);}}
 const result={id:effect.id,variant,frames:s.frameCount,differentChannels,maxChannelError:max,meanRuntimeMs:ms/s.frameCount,binaryBytes:c.binary.byteLength,samples};report.checks.push(result);console.log(JSON.stringify(result));assert.equal(differentChannels,0);}}
report.frames=report.checks.reduce((n,c)=>n+c.frames,0);assert.deepEqual(await fingerprints(),report.sourceHashes);report.status='passed';report.finishedAt=new Date().toISOString();await writeFile('docs/lightning-native-acceptance.json',JSON.stringify(report,null,2)+'\n');
