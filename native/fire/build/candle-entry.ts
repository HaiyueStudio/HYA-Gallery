import {configure,p,composite} from '../core';
import {drawNative} from '../candle';
export {parameters,output,dimensions} from '../core';
configure(72,92,-36,-72);
export function render(time:f64):void{p.reset();drawNative(time%4);composite();}
