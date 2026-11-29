import {configure,p,composite} from '../core';
import {drawNative} from '../shadow-tendrils';
export {parameters,output,dimensions} from '../core';
configure(224,146,-112,-114);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
