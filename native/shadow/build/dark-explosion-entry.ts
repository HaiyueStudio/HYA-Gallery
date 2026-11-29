import {configure,p,composite} from '../core';
import {drawNative} from '../dark-explosion';
export {parameters,output,dimensions} from '../core';
configure(296,264,-148,-214);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
