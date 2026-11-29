import {configure,p,composite} from '../core';
import {drawNative} from '../storm-cloud';
export {parameters,output,dimensions} from '../core';
configure(184,192,-92,-172);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
