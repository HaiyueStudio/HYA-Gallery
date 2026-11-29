import {configure,p,composite} from '../core';
import {drawNative} from '../grasping-hands';
export {parameters,output,dimensions} from '../core';
configure(216,132,-108,-108);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
