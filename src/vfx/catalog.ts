import type {Effect} from '../catalog.ts';
import {describe} from './labels.ts';
import {books} from './scores.ts';
const palettes:Record<string,string>={
  tide:'27bafa 68ffe2',plum:'a35bff ff99da',solar:'ff552b ffd956',amber:'e69a3d fff1a3',frost:'79ceff c7fffa',
  ink:'455881 f54b35',star:'6167ff f295ff',storm:'5472ff 53eeff',ember:'d92345 ff902d',mint:'12c9aa b7ff7d',
  azure:'156dff 47fff2',jade:'119b9f f2dc8f',wine:'ac1667 ff7464',sun:'f68147 fff7c3',orchid:'c64dff 6ef6ff',
  gold:'c78738 fce399',peach:'ff6686 ffe1ae',night:'45438b 8aafff',moss:'6eaf4f f3ed73',rose:'ff2e80 b64aff',
  rust:'a44624 fcb553',void:'5023a4 ee43b6',acid:'7ac531 cfff56',pearl:'95bcdc fff2db',red:'e9193c ffa7a0',
  plasma:'1f96fd ff397c',lime:'0ab883 ddff60',toxic:'87df46 ac4bff',copper:'aa5343 7efffa',mist:'657a9a adfff9'
};
export interface Layer {brush:string;angle:number;scale:number;x:number;y:number;delay:number}
export const scores=new Map<string,Layer[]>();
function parseLayer(token:string):Layer{
  const m=/^([a-z]+)(-?\d+)?(?:\*(\d+))?(?:@(-?\d+),(-?\d+))?(?:~(-?\d+))?$/.exec(token);
  if(!m)throw Error('Invalid layer '+token);
  return {brush:m[1],angle:Number(m[2]??0),scale:Number(m[3]??100)/100,x:Number(m[4]??0),y:Number(m[5]??0),delay:Number(m[6]??0)/100};
}
export const originals:Effect[]=[];
// Retain stable asset paths and disambiguate names shared with pixel art.
const titles:Record<string,[string,string?]>={
  thunderclap:['Ground Thunder'],eclipse:['Solar Prominence'],blessing:['Radiant Blessing'],
  blizzard:['Howling Blizzard'],tornado:['Passing Tornado'],hologram:['Holographic Drone','全息投影'],
  'ball-lightning':['Plasma Vortex','球形闪电'],'falling-stars':['Starfall Cascade','群星坠落']
};
for(const [category,categoryName,hints,seconds,rows]of books){
  for(const line of rows.trim().split('\n')){
    const [name,slug,palette,...cues]=line.trim().split(/\s+/);
    const id=category+'/'+slug;
    if(scores.has(id)||!palettes[palette]||cues.length<2)throw Error('Invalid score '+line);
    const layers=cues.map(parseLayer);
    scores.set(id,layers);
    const [color,accent]=palettes[palette].split(' ').map(c=>'#'+c);
    const english=titles[slug]?.[0]??slug.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');
    const seed=Array.from(slug).reduce((h,s)=>(h*31+s.charCodeAt(0))%65521,17);
    const duration=+(seconds+Math.max(0,...layers.map(l=>l.delay))+.08*(layers.length-2)).toFixed(2);
    const loop=String(category)==='auras';
    const terms=layers.map(l=>describe(l.brush));
    const phrases=terms.map(([label])=>label);
    const description=Array.from(new Set(phrases),name=>{
      const count=phrases.filter(p=>p===name).length;
      return count>1?name+' × '+count:name;
    }).join(' · ');
    const tags=new Set([...hints.split(' '),...layers.map(l=>l.brush),...terms.flat(),'矢量','vector']);
    const alias=titles[slug]?.[1];
    if(alias)tags.add(alias);
    originals.push({id,name,english,category,categoryName,description,
      tags:[...tags],color,duration,loop,posterTime:+(duration*.42).toFixed(6),
      parameters:[
        {key:'color',label:'主色',type:'color',default:color},
        {key:'accent',label:'高光色',type:'color',default:accent},
        {key:'power',label:'展开幅度',type:'number',min:.65,max:1.18,step:.01,default:1},
        {key:'particles',label:'粒子密度',type:'number',min:.5,max:1.75,step:.25,default:1},
        {key:'seed',label:'随机种子',type:'number',min:1,max:65535,step:1,default:seed}
      ]});
  }
}
