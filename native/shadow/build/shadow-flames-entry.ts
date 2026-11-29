import {configure,p,composite} from '../core';
import {drawNative} from '../shadow-flames';
export {parameters,output,dimensions} from '../core';
configure(120,128,-60,-110);
export function render(time:f64):void{p.reset();drawNative(time%2.4);composite();}
