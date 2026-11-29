import {configure,p,composite} from '../core';
import {drawNative} from '../spark-arc';
export {parameters,output,dimensions} from '../core';
configure(140,136,-70,-116);
export function render(time:f64):void{p.reset();drawNative(time%2);composite();}
