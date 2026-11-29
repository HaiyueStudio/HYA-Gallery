import {configure,p,composite} from '../core';
import {drawNative} from '../eclipse';
export {parameters,output,dimensions} from '../core';
configure(176,160,-88,-80);
export function render(time:f64):void{p.reset();drawNative(time%4);composite();}
