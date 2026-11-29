import {configure,p,composite} from '../core';
import {drawNative} from '../soul-drain';
export {parameters,output,dimensions} from '../core';
configure(224,136,-48,-118);
export function render(time:f64):void{p.reset();drawNative(time%3.2);composite();}
