import {configure,p,composite} from '../core';
import {drawNative} from '../ice-shatter';
export {parameters,output,dimensions} from '../core';
configure(240,128,-76,-98);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
