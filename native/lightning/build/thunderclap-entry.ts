import {configure,p,composite} from '../core';
import {drawNative} from '../thunderclap';
export {parameters,output,dimensions} from '../core';
configure(388,172,-194,-132);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
