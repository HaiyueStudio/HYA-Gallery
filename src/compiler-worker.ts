import {EFFECTS} from './catalog.ts';
import {compileEffect} from './compiler/index.ts';
self.onmessage=(event:MessageEvent<{effectId:string;parameters:Record<string,unknown>}>)=>{
  try{const effect=EFFECTS.find(e=>e.id===event.data.effectId);if(!effect||effect.category!=='weather')throw Error('不支持的后台素材');const compiled=compileEffect(effect,event.data.parameters);self.postMessage({compiled},{transfer:[compiled.binary]});}
  catch(error){self.postMessage({error:String(error)});}
};
