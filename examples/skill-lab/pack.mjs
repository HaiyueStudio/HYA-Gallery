import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {describe} from './timing.mjs';
import {skills} from './catalog.mjs';

const root=new URL('./',import.meta.url);
export async function packSkills(out=root,spec='@haiyue/animation-spec',entries=skills){
  const {ANIMATION_SHADER_EFFECT_EXTENSION_ID:type,createAnimationShaderParseOptions,
    encodeAnimationBinary,parseAnimation}=await import(spec);
  await mkdir(out,{recursive:true});
  const shared=await readFile(new URL('light.wgsl',root),'utf8');
  const camera=await readFile(new URL('space.wgsl',root),'utf8');
  const stage=await readFile(new URL('arena.wgsl',root),'utf8');
  const combat=await readFile(new URL('combat.wgsl',root),'utf8');
  for(const {id,name,duration,pitch,arena,lib,knobs} of entries){
    const helper=lib?await readFile(new URL(lib+'.wgsl',root),'utf8'):'';
    const shader=shared+'\n'+camera+'\n'+ (arena?stage:'')+(knobs?combat:'')+helper+await readFile(new URL(id+'.wgsl',root),'utf8');
    const size=knobs?[1280,720]:[960,540];
    const extra=id==='ward'?[
      {name:'命中方位',slot:1,kind:'float',min:-3.142,max:3.142,step:.001,value:.423,initial:.423},
      {name:'命中仰角',slot:2,kind:'float',min:-1.571,max:1.571,step:.001,value:.276,initial:.276}
    ]:[];
    if(arena&&!knobs)extra.push({name:'地面环境',slot:3,kind:'float',min:0,max:1,step:1,value:0,initial:0});
    const parameters=knobs?knobs.map(({unit,...k},slot)=>({...k,slot,kind:'float',value:k.initial})):[
      {name:'强度',slot:0,kind:'float',min:.25,max:1.5,step:.01,value:1,initial:1},...extra
    ];
    const component={type,abi:'frame-uniforms-v1',size,parameters,
      presets:[{name:'默认',values:Object.fromEntries(parameters.map(p=>[p.slot,p.initial]))}],textures:[],passes:[{id:'image',wgsl:shader,dimensions:Array(4).fill('2d'),channels:Array(4).fill({kind:'none'})}]};
    const doc={format:'haiyue-animation',version:'1.0',name,canvas:{width:size[0],height:size[1],coordinateSystem:'screen-y-down'},
      duration,frameRate:60,endBehavior:knobs?'hold':'loop',extensionsRequired:[type],extensionsUsed:[type],resources:[],nodes:[{id,components:[component]}]};
    if(knobs)describe(doc);
    const options=createAnimationShaderParseOptions(),binary=encodeAnimationBinary(doc,options);
    if(parseAnimation(binary,options).nodes[0].components[0].passes[0].wgsl!==shader)throw Error(id+' shader roundtrip');
    await writeFile(new URL(id+'.hya',out),new Uint8Array(binary));
  }
}
if(process.argv[1]===fileURLToPath(import.meta.url))await packSkills();
