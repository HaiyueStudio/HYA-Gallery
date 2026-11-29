import {configure,p,composite} from '../core';
import {drawNative} from '../fire-tornado';
export {parameters,output,dimensions} from '../core';
configure(136,200,-68,-176);
export function render(time:f64):void{p.reset();drawNative(time%2);composite();}
