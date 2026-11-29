import {configure,p,composite} from '../core';
import {drawNative} from '../spirit-flame';
export {parameters,output,dimensions} from '../core';
configure(96,140,-48,-102);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
