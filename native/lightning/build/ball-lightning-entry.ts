import {configure,p,composite} from '../core';
import {drawNative} from '../ball-lightning';
export {parameters,output,dimensions} from '../core';
configure(152,120,-76,-100);
export function render(time:f64):void{p.reset();drawNative(time%4);composite();}
