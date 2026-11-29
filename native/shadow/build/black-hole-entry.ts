import {configure,p,composite} from '../core';
import {drawNative} from '../black-hole';
export {parameters,output,dimensions} from '../core';
configure(200,148,-100,-132);
export function render(time:f64):void{p.reset();drawNative(time%4);composite();}
