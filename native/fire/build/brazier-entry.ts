import {configure,p,composite} from '../core';
import {drawNative} from '../brazier';
export {parameters,output,dimensions} from '../core';
configure(128,164,-64,-144);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
