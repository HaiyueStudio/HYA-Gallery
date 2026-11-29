import {configure,p,composite} from '../core';
import {drawNative} from '../meteor';
export {parameters,output,dimensions} from '../core';
configure(288,248,-158,-216);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
