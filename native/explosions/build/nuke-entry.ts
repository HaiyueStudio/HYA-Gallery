import {configure,p,composite} from '../core';
import {drawNative} from '../nuke';
export {parameters,output,dimensions} from '../core';
configure(416,336,-208,-292);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
