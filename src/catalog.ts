import {COMPLETE_EFFECTS} from './complete-catalog.ts';
import {MAGIC_EFFECTS} from './magic-catalog.ts';
import {WATER_EFFECTS,TRANSITION_EFFECTS} from './portable-catalog.ts';
import {ELEMENT_EFFECTS} from './element-catalog.ts';
import {MELEE_EFFECTS} from './melee-catalog.ts';
import {FIRE_EFFECTS} from './fire-catalog.ts';
import {LIGHTNING_EFFECTS} from './lightning-catalog.ts';
import {ICE_EFFECTS} from './ice-catalog.ts';
import {WEATHER_EFFECTS} from './weather-catalog.ts';
import {ACTOR_EFFECTS} from './actor-catalog.ts';
export type ParameterValue = number | string | boolean;
export type Parameters = Record<string, ParameterValue>;
export interface Parameter {
  key: string; label: string; type: 'number' | 'color' | 'text' | 'boolean';
  default: ParameterValue; min?: number; max?: number; step?: number; unit?: string; maxLength?: number;
}
export interface Effect {
  id: string; name: string; english: string; category: string; categoryName: string;
  description: string; tags: string[]; color: string; duration: number; loop: boolean;
  posterTime: number; parameters: Parameter[];
  batch?: 2; sourceMatched?: boolean; nativeBackend?: 'wasm-rgba';
}
export const PLANNED_EFFECTS: Effect[] = [
  ...MAGIC_EFFECTS,
  ...MELEE_EFFECTS,
  ...WATER_EFFECTS,
  ...TRANSITION_EFFECTS,
  ...FIRE_EFFECTS,
  ...ICE_EFFECTS,
  ...LIGHTNING_EFFECTS,
  ...ELEMENT_EFFECTS,
  ...ACTOR_EFFECTS,
  ...WEATHER_EFFECTS,
  ...COMPLETE_EFFECTS,
];
export const PENDING_EFFECTS=PLANNED_EFFECTS.filter(e=>e.sourceMatched&&!e.nativeBackend);
export const EFFECTS=PLANNED_EFFECTS.filter(e=>!e.sourceMatched||e.nativeBackend);
export const CATEGORIES = [...new Map(PLANNED_EFFECTS.map(e=>[e.category,{id:e.category,name:e.categoryName}])).values()];
export function defaults(effect:Effect): Parameters { return Object.fromEntries(effect.parameters.map(p=>[p.key,p.default])); }
export function normalizeParameters(effect:Effect,input:Record<string,unknown> = {}): Parameters {
  const out:Parameters={};
  for(const p of effect.parameters){
    const raw=input[p.key]??p.default;
    if(p.type==='number'){
      const n=Number(raw); if(typeof raw==='string'&&raw.trim()===''||!Number.isFinite(n)) throw new TypeError(`${p.label}必须为有限数字`);
      const step=p.step??1; out[p.key]=Math.max(p.min!,Math.min(p.max!,Math.round(n/step)*step));
    } else if(p.type==='color'){
      if(typeof raw!=='string'||!/^#[0-9a-f]{6}$/i.test(raw))throw new TypeError('颜色必须是六位十六进制色值');out[p.key]=raw.toLowerCase();
    } else if(p.type==='boolean'){
      if(typeof raw!=='boolean')throw new TypeError(`${p.label}必须为布尔值`);out[p.key]=raw;
    } else {
      if(typeof raw!=='string'||raw.length>(p.maxLength??12)||!/^[-+0-9A-Za-z!? .]*$/.test(raw))throw new TypeError(`文字限 ${p.maxLength??12} 位拉丁字母、数字、空格及 -+!? .`);out[p.key]=raw;
    }
  }
  return out;
}
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().trim();
function distance(a:string,b:string):number {
  let prev=Array.from({length:b.length+1},(_,i)=>i),before=prev;
  for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++){next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])next[j]=Math.min(next[j],before[j-2]+1);}before=prev;prev=next;}return prev[b.length];
}
export function searchEffects(query:string,category='all',loop='all'):Effect[]{
  const tokens=norm(query).split(/\s+/).filter(Boolean);
  return EFFECTS.filter(e=>(category==='all'||e.category===category)&&(loop==='all'||e.loop===(loop==='loop'))).map(effect=>{
    const fields=[effect.id,effect.name,effect.english,effect.categoryName,...effect.tags,effect.description].map(norm);
    const words=fields.flatMap(f=>f.split(/[\s/\-]+/));let score=0;
    for(const q of tokens){if(fields.some(f=>f===q)){score+=100;continue;}if(fields.some(f=>f.includes(q))){score+=70;continue;}const d=Math.min(...words.map(w=>distance(q,w)));if(q.length>=3&&d<=Math.max(1,Math.floor(q.length*.25)))score+=30-d+(effect.english.toLowerCase().split(/[\s-]+/).some(w=>distance(q,w)===d)?5:0);else return {effect,score:-1};}
    return {effect,score};
  }).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score).map(x=>x.effect);
}
