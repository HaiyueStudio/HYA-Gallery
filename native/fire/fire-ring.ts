import {Ring} from './ring-effect';
import {advance} from './timeline';
import {P,round,shiftOutput} from './core';
import {RingAct} from './ring-act';
let shakeX:i32=0,shakeY:i32=0;
export function drawNative(time:f64):void{shakeX=0;shakeY=0;if(!P[9]){const sim=new Ring();advance(sim,time);sim.drawBack();sim.drawFront();return;}const act=new RingAct(),frames=i32(round(time*30));for(let i=0;i<frames;i++)act.update(1/f64(30));act.draw();const shake=act.shake();shakeX=shake[0];shakeY=shake[1];}
export function postComposite():void{shiftOutput(shakeX,shakeY);}
