// Static artwork input to the live text rasterizer; no animated image data.
import {writeFile} from 'node:fs/promises';
import {FONTS} from '../vendor/pixelfx/src/core/font.js';
let source='// Static MIT glyph input, never animation frames.\nexport class Glyph{constructor(public rows:Array<string>,public w:i32){}}\n';
for(const [font,F]of Object.entries(FONTS))source+=`function ${font}(ch:string):Glyph|null{${Object.entries(F.glyphs).map(([ch,g])=>'if(ch=='+JSON.stringify(ch)+')return new Glyph('+JSON.stringify(g.rows.map(r=>r.map(x=>x?'1':'0').join('')))+','+g.w+');').join('')}return null;}\n`;
source+='export function glyph(ch:string,font:string):Glyph|null{let g=font=="mini"?mini(ch):big(ch);return g?g:font=="mini"?mini(ch.toUpperCase()):big(ch.toUpperCase());}\n';
await writeFile('native/complete/fonts.ts',source);
