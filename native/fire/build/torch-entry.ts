import {configure,p,composite} from '../core';
import {drawNative} from '../torch';
export {parameters,output,dimensions} from '../core';
configure(88,136,-44,-102);
export function render(time:f64):void{p.reset();drawNative(time%2);composite();}
