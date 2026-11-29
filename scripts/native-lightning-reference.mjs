// QA only: pinned upstream implementations execute independently of native WASM.
import {lightningSpec} from '../src/compiler/lightning-source.js';
import {LIGHTNING_META} from '../src/lightning-meta.ts';
import {createFrame,clearFrame,createFx,composite} from '../vendor/pixelfx/src/core/fx.js';
export function lightningParameters(id,parameters={}){const s=lightningSpec(id,{...parameters,actor:false,performance:false}),params=new Array(16).fill(0);params[0]=s.options.light;params[1]=s.options.seed;params[6]=s.options.charge??s.options.reach??s.options.tendrils??0;for(const [key,value]of Object.entries(s.options))if(Array.isArray(value))for(const hex of value){const n=parseInt(hex.slice(1),16);params.push((0xff000000|(n&255)<<16|(n&0xff00)|n>>>16)>>>0);}return params;}
export function lightningReference(id,parameters={},actorImage){const spec=lightningSpec(id,{...parameters,actor:false,performance:false},actorImage),view=LIGHTNING_META[id].viewport,f=createFrame(...view.size,view.box.x0,view.box.y0),rgba=new Uint8ClampedArray(f.w*f.h*4),fx=createFx(spec.mod,spec.options);return {...spec,...view,fx,render(){fx.draw(clearFrame(f));composite(f,rgba,null);return rgba;}};}
