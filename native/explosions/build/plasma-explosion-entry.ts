import {configure,p,composite} from '../core';
import {drawNative} from '../plasma-explosion';
export {parameters,output,dimensions} from '../core';
configure(240,216,-120,-108);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
