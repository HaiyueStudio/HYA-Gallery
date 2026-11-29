import {configure,p,composite} from '../core';
import {drawNative} from '../frost-breath';
export {parameters,output,dimensions} from '../core';
configure(200,120,-20,-58);
export function render(time:f64):void{p.reset();drawNative(time%1.2);composite();}
