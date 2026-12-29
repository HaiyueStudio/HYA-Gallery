import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const here=new URL('./',import.meta.url);
export async function packCard(output=new URL('moon-card.hya',here),spec='@haiyue/animation-spec') {
  const {ANIMATION_SHADER_EFFECT_EXTENSION_ID:type, createAnimationShaderParseOptions,
    encodeAnimationBinary,parseAnimation}=await import(spec);
  const size=[960,1260];
  const resources=await Promise.all(['moon','hero','ink'].map(async id=>{
    const bytes=await readFile(new URL('art/'+id+'.png',here));
    if(bytes.toString('ascii',1,4)!=='PNG')throw Error('Expected a PNG for '+id);
    return {type:'image',id,width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),
      mimeType:'image/png',uri:'data:image/png;base64,'+bytes.toString('base64')};
  }));
  const wgsl=await readFile(new URL('card.wgsl',here),'utf8');
  const effect={
    type,abi:'frame-uniforms-v1',size,parameters:[
      {name:'月光强度',slot:0,kind:'float',min:0,max:1,step:.01,value:1,initial:1}
    ],
    presets:[1,2,3,4,5].map(n=>({name:n+'级',values:{0:n*.2}})),
    textures:resources.map(({id})=>({id,dimension:'2d',resources:[id]})),
    passes:[{id:'image',wgsl,dimensions:Array(4).fill('2d'),
      channels:[...resources.map(({id})=>({kind:'texture',texture:id})),{kind:'none'}]}]
  };
  const document={format:'haiyue-animation',version:'1.0',name:'海月 · 水月幻境',
    canvas:{width:size[0],height:size[1],coordinateSystem:'screen-y-down'},
    duration:6,frameRate:60,endBehavior:'loop',extensionsUsed:[type],extensionsRequired:[type],
    nodes:[{id:'moon-card',components:[effect]}],resources};
  const options=createAnimationShaderParseOptions();
  const binary=encodeAnimationBinary(document,options);
  const roundtrip=parseAnimation(binary,options);
  if(roundtrip.nodes[0].components[0].passes[0].wgsl!==wgsl || roundtrip.resources.length!==3)
    throw Error('Incomplete HYA shader resource round trip');
  await writeFile(output,new Uint8Array(binary));
}
if(process.argv[1]===fileURLToPath(import.meta.url)) await packCard();
