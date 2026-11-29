import {configure,p,composite} from '../core';
import {drawNative} from '../flame-pillar';
export {parameters,output,dimensions} from '../core';
configure(200,328,-100,-296);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
