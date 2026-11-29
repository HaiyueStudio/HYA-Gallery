import {configure,p,composite} from '../core';
import {drawNative} from '../ice-spikes';
export {parameters,output,dimensions} from '../core';
configure(349,150,-32,-126);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
