import {configure,p,composite} from '../core';
import {drawNative} from '../implosion';
export {parameters,output,dimensions} from '../core';
configure(224,200,-112,-100);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
