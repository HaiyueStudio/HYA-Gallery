import {configure,p,composite} from '../core';
import {drawNative} from '../fireball';
export {parameters,output,dimensions} from '../core';
configure(170,90,-129,-45);
export function render(time:f64):void{p.reset();drawNative(time%1.2);composite();}
