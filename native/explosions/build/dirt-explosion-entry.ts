import {configure,p,composite} from '../core';
import {drawNative} from '../dirt-explosion';
export {parameters,output,dimensions} from '../core';
configure(276,256,-138,-214);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
