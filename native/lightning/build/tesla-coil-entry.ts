import {configure,p,composite} from '../core';
import {drawNative} from '../tesla-coil';
export {parameters,output,dimensions} from '../core';
configure(240,152,-120,-128);
export function render(time:f64):void{p.reset();drawNative(time%2.4);composite();}
