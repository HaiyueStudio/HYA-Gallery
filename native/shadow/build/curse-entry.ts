import {configure,p,composite} from '../core';
import {drawNative} from '../curse';
export {parameters,output,dimensions} from '../core';
configure(128,140,-64,-116);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
