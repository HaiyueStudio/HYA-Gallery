import {configure,p,composite} from '../core';
import {drawNative} from '../ice-crystal';
export {parameters,output,dimensions} from '../core';
configure(112,130,-56,-114);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
