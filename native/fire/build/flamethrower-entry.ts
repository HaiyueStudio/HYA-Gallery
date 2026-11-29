import {configure,p,composite} from '../core';
import {drawNative} from '../flamethrower';
export {parameters,output,dimensions} from '../core';
configure(245,120,-38,-68);
export function render(time:f64):void{p.reset();drawNative(time%1.6);composite();}
