import {configure,p,composite} from '../core';
import {drawNative} from '../fire-breath';
export {parameters,output,dimensions} from '../core';
configure(176,132,-20,-80);
export function render(time:f64):void{p.reset();drawNative(time%1.5);composite();}
