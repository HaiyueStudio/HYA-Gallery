import type {ActorImage} from './actor.ts';
export interface IceActor {mask:{w:number;h:number;data:Uint8Array};pixels:Uint32Array;w:number;h:number;x:number;y:number;k:number;head:number[];chest:number[];}
export function iceActor(image:ActorImage):IceActor;
export function drawIceActor(p:unknown,actor:IceActor):void;
