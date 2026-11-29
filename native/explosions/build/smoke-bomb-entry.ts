import {configure,p,composite} from '../core';
import {drawNative} from '../smoke-bomb';
export {parameters,output,dimensions} from '../core';
configure(276,192,-138,-164);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
