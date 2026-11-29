import {configure,p,composite} from '../core';
import {drawNative} from '../void-orb';
export {parameters,output,dimensions} from '../core';
configure(184,176,-92,-158);
export function render(time:f64):void{p.reset();drawNative(time%3.2);composite();}
