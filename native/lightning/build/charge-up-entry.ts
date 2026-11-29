import {configure,p,composite} from '../core';
import {drawNative} from '../charge-up';
export {parameters,output,dimensions} from '../core';
configure(288,200,-132,-156);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
