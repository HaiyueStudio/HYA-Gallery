// Companion metadata is optional. A player only needs the shader extension.
export const AUTHORING='org.haiyue.gallery-authoring@1';
export function cueTime(id,values){
  switch(id){
    case 'tide': return .144+values[7]*.5;
    case 'comet': return .25+values[5];
    case 'judgment': return .77;
    case 'bloom': return 1.43;
    case 'riftcut': return .53;
  }
}
export function describe(doc){
  const {id,components}=doc.nodes[0];
  const values=components[0].parameters.map(p=>p.value);
  const time=cueTime(id,values);
  if(time==null)return;
  const events=[];
  if(id==='tide')events.push({type:'swing',time:.144,duration:values[7],label:'挥击'});
  if(id==='comet')events.push({type:'launch',time:.25,duration:values[5],label:'飞行'});
  events.push({time:Number(time.toFixed(4)),type:id==='bloom'?'heal':'impact',
    label:id==='bloom'?'盛放':id==='riftcut'?'裂开':'命中'});
  if(id==='judgment')events.push({type:'return',time:.997,label:'回击'});
  if(id==='riftcut')events.push({type:'collapse',time:2.34,label:'坍缩'});
  const {width,height}=doc.canvas;
  const parameters=Object.fromEntries(components[0].parameters.map(p=>[p.name,p.value]));
  if(!doc.extensionsUsed.includes(AUTHORING))doc.extensionsUsed.push(AUTHORING);
  doc.extensions={...doc.extensions,[AUTHORING]:{version:1,effectId:'skill-lab/'+id,
    recipeVersion:1,representation:'shader',parameters,origin:[width/2,height/2],events}};
}
