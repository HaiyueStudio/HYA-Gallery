import assert from 'node:assert/strict';
import {mkdir,writeFile,readdir} from 'node:fs/promises';
import {portableReference,portableRuntime} from './complete-reference.mjs';
const category=process.argv[2]??'impacts',names=process.argv.slice(3),output='.artifacts/complete-'+category;await mkdir(output,{recursive:true});if(!names.length)names.push(...(await readdir('vendor/pixelfx/src/fx/'+category)).filter(n=>n.endsWith('.js')&&!n.startsWith('_')).map(n=>n.slice(0,-3)));
const report={startedAt:new Date().toISOString(),category,checks:[]};
for(const name of names){const id=category+'/'+name,parameters=JSON.parse(process.env.QA_PARAMETERS??'{}'),s=await portableReference(id,parameters),r=await portableRuntime(id,parameters);let time=0,bad=0,max=0,first=null,total=0;
 for(let i=0;i<s.frameCount;i++){if(i){s.fx.update(1/s.fps);time+=1/s.fps;}const b=s.render(),start=performance.now(),a=r.render(time);total+=performance.now()-start;for(let k=0;k<a.length;k++){const d=Math.abs(a[k]-b[k]);if(d){bad++;max=Math.max(max,d);if(!first){first={frame:i,time,x:(k/4|0)%s.size[0]+s.box.x0,y:Math.floor((k/4|0)/s.size[0])+s.box.y0,channel:k%4,actual:a[k],reference:b[k]};await writeFile(output+'/'+name+'-actual.rgba',a);await writeFile(output+'/'+name+'-original.rgba',b);}}}}
 const result={id,parameters,frames:s.frameCount,differentChannels:bad,maxChannelError:max,firstDifference:first,meanRuntimeMs:total/s.frameCount};report.checks.push(result);console.log(JSON.stringify(result));}
report.status=report.checks.every(c=>c.differentChannels===0)?'passed':'failed';report.finishedAt=new Date().toISOString();await writeFile(output+'/cpu-report.json',JSON.stringify(report,null,2)+'\n');assert.equal(report.status,'passed');
