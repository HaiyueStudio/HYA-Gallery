import {configure,p,composite} from '../core';
import {drawNative} from '../hex-sigil';
export {parameters,output,dimensions} from '../core';
configure(184,144,-92,-120);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
