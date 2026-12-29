import {encodeHyaResourcePack} from '@haiyue/animation-spec';
import {HYA_PACK_OPTIONS} from './hya-format.ts';
import {EFFECTS} from './catalog.ts';
import {compileEffect,type Compiled} from './compiler/index.ts';
import {bundle} from './export.ts';

// The editor can keep playing while the complete library is rebuilt from an
// immutable snapshot of the selected recipe and defaults for the rest.
self.onmessage=({data:{current,format}}:MessageEvent<{current:Compiled|null;format:'zip'|'hyap'}>)=>{
  try{
    const all=EFFECTS.map(e=>current&&e.id===current.effect.id?current:compileEffect(e));
    const bytes=format==='zip'?bundle(all).buffer:
      encodeHyaResourcePack(all.map(c=>({id:c.effect.id,data:c.binary})),HYA_PACK_OPTIONS);
    self.postMessage({bytes},{transfer:[bytes]});
  }catch(error){self.postMessage({error:String(error)})}
};
