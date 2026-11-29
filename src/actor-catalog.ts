import type {Effect,Parameter} from './catalog.ts';
const parameters:Parameter[]=[{key:'idle',label:'待机起伏',type:'number',default:0,min:0,max:2,step:1},{key:'tint',label:'染色色调',type:'color',default:'#ffffff'},{key:'tintMix',label:'染色强度',type:'number',default:0,min:0,max:1,step:.05}];
export const ACTOR_EFFECTS:Effect[]=[
 {id:'actors/ice-caster',name:'独立演示角色',english:'Standalone ice caster',description:'与冻结轮廓匹配的中性角色，可独立摆放、染色和待机，不包含技能特效。',tags:['角色','人物','演示','独立','替身','actor','caster','character','companion']},
 {id:'actors/training-dummy',name:'独立木人桩',english:'Standalone training dummy',description:'原版麻布木人桩，保留木纹、稻草、缝线和靶心；可单独摆放或替换。',tags:['木人桩','木桩','靶子','目标','稻草','训练','独立','dummy','target','companion']},
].map(e=>({...e,category:'actors',categoryName:'角色与靶子',color:'#b6b9c3',duration:2,loop:true,posterTime:.5,parameters,sourceMatched:true,nativeBackend:'wasm-rgba'}));
