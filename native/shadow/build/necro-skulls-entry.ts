import {configure,p,composite} from '../core';
import {drawNative} from '../necro-skulls';
export {parameters,output,dimensions} from '../core';
configure(152,132,-76,-116);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
