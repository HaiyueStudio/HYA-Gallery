import {configure,p,composite} from '../core';
import {drawNative} from '../firework-rocket';
export {parameters,output,dimensions} from '../core';
configure(316,316,-158,-296);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
