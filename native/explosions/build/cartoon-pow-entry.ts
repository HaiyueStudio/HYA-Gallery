import {configure,p,composite} from '../core';
import {drawNative} from '../cartoon-pow';
export {parameters,output,dimensions} from '../core';
configure(200,160,-100,-80);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
