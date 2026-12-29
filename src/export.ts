import {AUTHORING,presetOf,fidelityOf,representationOf,type Compiled} from './compiler/index.ts';
import {assertNativeAnimation} from './native-policy.ts';
import {THIRD_PARTY_NOTICES} from './third-party.ts';
const encoder=new TextEncoder();
const license=`MIT License\n\nCopyright (c) 2026 HaiyueStudio\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n`;
export function download(filename:string,bytes:BlobPart,type='application/octet-stream'):void {
  const url=URL.createObjectURL(new Blob([bytes],{type}));const a=document.createElement('a');a.href=url;a.download=filename;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function crc32(data:Uint8Array):number {let c=0xffffffff;for(const byte of data){c^=byte;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
/** ZIP store mode, UTF-8 filenames, fixed timestamps: reproducible without dependencies. */
export function zip(files:{name:string;bytes:Uint8Array}[]):Uint8Array {
  const locals:Uint8Array[]=[],directory:Uint8Array[]=[];let offset=0;
  for(const file of files){const name=encoder.encode(file.name),crc=crc32(file.bytes),local=new Uint8Array(30+name.length),v=new DataView(local.buffer);
    v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,33,true);v.setUint32(14,crc,true);v.setUint32(18,file.bytes.length,true);v.setUint32(22,file.bytes.length,true);v.setUint16(26,name.length,true);local.set(name,30);
    const central=new Uint8Array(46+name.length),c=new DataView(central.buffer);c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,33,true);c.setUint32(16,crc,true);c.setUint32(20,file.bytes.length,true);c.setUint32(24,file.bytes.length,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);central.set(name,46);directory.push(central);locals.push(local,file.bytes);offset+=local.length+file.bytes.length;
  }
  const length=directory.reduce((n,v)=>n+v.length,0),end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,length,true);v.setUint32(16,offset,true);
  const out=new Uint8Array(offset+length+22);let at=0;for(const chunk of [...locals,...directory,end]){out.set(chunk,at);at+=chunk.length;}return out;
}
export function bundle(compiled:Compiled[]):Uint8Array {
  for(const c of compiled)assertNativeAnimation(c.document);
  const json=(v:unknown)=>encoder.encode(JSON.stringify(v,null,2)+'\n');
  const files=compiled.flatMap(c=>[{name:`${c.effect.id}.hya`,bytes:new Uint8Array(c.binary)},{name:`${c.effect.id}.preset.json`,bytes:json(presetOf(c))}]);
  files.push({name:'catalog.json',bytes:json({format:'hya-gallery-library',version:1,effects:compiled.map(c=>({id:c.effect.id,name:c.effect.name,category:c.effect.category,batch:c.effect.batch??1,file:c.effect.id+'.hya',bytes:c.binary.byteLength,representation:representationOf(c.effect),fidelity:(c.document.extensions?.[AUTHORING] as {fidelity?:string}|undefined)?.fidelity??fidelityOf(c.effect,c.parameters,c.actorImage),duration:c.document.duration,loop:c.effect.loop,events:c.cues}))})});
  files.push({name:'README.txt',bytes:encoder.encode("HYA Gallery / Native Effects\n\nThe complete library contains 756 original vector effects across 18 categories and all 244 pinned pixelfx effects across 21 categories, plus two standalone actor/target materials. All run in the standard Haiyue animation player.\nAll 46 former atlas effects have native replacements. No pending atlas material is included.\nIce and melee skill assets contain no base actor or training dummy. Actors/targets are separate HYA. Silhouette effects accept static subject input. Moves preserve the authored skill cue graph; character poses, target performance and camera hit-stops remain separate from the pure skill.\nNo spritesheets, image sequences or baked animation frames are included.\n\nLoad .hya with @haiyue/extensions/animation and @haiyue/animation-spec.\nNo external textures or fonts are required.\nUses built-in org.haiyue.vector-shape@1 and org.haiyue.procedural-raster@1 components from the local Engine; no Gallery handler or pixelfx runtime is needed.\nOptional org.haiyue.gallery-authoring@1 metadata retains editable presets and event cues.\nExample: see examples/game-consumer in the HYA Gallery source.\nRespect THIRD_PARTY_NOTICES.txt when distributing these assets.\n\nCopyright (c) 2026 HaiyueStudio. MIT License.\n")});
  files.push({name:'THIRD_PARTY_NOTICES.txt',bytes:encoder.encode(THIRD_PARTY_NOTICES)});
  files.push({name:'LICENSE',bytes:encoder.encode(license)});
  return zip(files);
}
