import {configure,p,composite} from '../core';
import {drawNative} from '../firework-burst';
export {parameters,output,dimensions} from '../core';
configure(256,264,-128,-108);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
